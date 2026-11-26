/**
 * lib/firestore-service.ts
 * Layanan Data Access Layer (DAL) terpusat untuk Cloud Firestore
 * Dilengkapi fallback reaktif ke in-memory mock store jika Firebase belum terhubung
 * atau terjadi gangguan jaringan.
 * Sesuai RULES.md (SRP & Strict TypeScript)
 */

import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  query,
  orderBy,
  type Unsubscribe,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { mockStore } from "./mock-store";
import type {
  Product,
  Transaction,
  Shift,
  Incident,
  StaffMetric,
  AppData,
  FirestoreCollectionName,
} from "@/types/bsc";

/**
 * Cek apakah saat ini Firestore aktif digunakan
 */
export function isUsingFirestore(): boolean {
  return Boolean(isFirebaseConfigured && db);
}

// ============================================================================
// Real-time Subscriptions (onSnapshot with Reactive Fallback)
// ============================================================================

/**
 * Berlangganan perubahan real-time pada satu koleksi
 */
export function subscribeCollection<T>(
  collectionName: FirestoreCollectionName,
  onData: (data: T[]) => void,
  onError?: (error: unknown) => void
): Unsubscribe {
  if (!isUsingFirestore() || !db) {
    // Mode In-Memory Fallback
    return mockStore.subscribeCollection(
      collectionName,
      (items) => onData(items as unknown as T[])
    );
  }

  try {
    const colRef = collection(db, collectionName);
    // Urutkan transaksi & shift berdasarkan waktu terbaru jika memungkinkan
    const q =
      collectionName === "transactions"
        ? query(colRef, orderBy("createdAt", "desc"))
        : collectionName === "shifts"
        ? query(colRef, orderBy("closedAt", "desc"))
        : colRef;

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data: T[] = [];
        snapshot.forEach((docSnap) => {
          data.push({ id: docSnap.id, ...docSnap.data() } as unknown as T);
        });
        onData(data);
      },
      (error) => {
        console.warn(
          `[Firestore] onSnapshot error pada '${collectionName}', beralih ke mock-store:`,
          error.message
        );
        if (onError) onError(error);
        // Fallback ke mock store jika koneksi Firestore terputus
        mockStore.subscribeCollection(
          collectionName,
          (items) => onData(items as unknown as T[])
        );
      }
    );

    return unsubscribe;
  } catch (error) {
    console.warn(
      `[Firestore] Gagal menginisialisasi subscription '${collectionName}', memakai mock-store:`,
      error
    );
    return mockStore.subscribeCollection(
      collectionName,
      (items) => onData(items as unknown as T[])
    );
  }
}

/**
 * Berlangganan seluruh 5 koleksi sekaligus (Single Subscription Hub)
 * Mencegah multiple listeners di app/page.tsx
 */
export function subscribeAllAppData(
  onData: (data: AppData) => void,
  onError?: (error: unknown) => void
): Unsubscribe {
  if (!isUsingFirestore() || !db) {
    return mockStore.subscribeAll(onData);
  }

  let products: Product[] = [];
  let transactions: Transaction[] = [];
  let shifts: Shift[] = [];
  let incidents: Incident[] = [];
  let staffMetrics: StaffMetric[] = [];

  const emit = () => {
    onData({
      products: [...products],
      transactions: [...transactions],
      shifts: [...shifts],
      incidents: [...incidents],
      staffMetrics: [...staffMetrics],
    });
  };

  const unsubs: Unsubscribe[] = [];

  unsubs.push(
    subscribeCollection<Product>("products", (data) => {
      products = data;
      emit();
    }, onError)
  );

  unsubs.push(
    subscribeCollection<Transaction>("transactions", (data) => {
      transactions = data;
      emit();
    }, onError)
  );

  unsubs.push(
    subscribeCollection<Shift>("shifts", (data) => {
      shifts = data;
      emit();
    }, onError)
  );

  unsubs.push(
    subscribeCollection<Incident>("incidents", (data) => {
      incidents = data;
      emit();
    }, onError)
  );

  unsubs.push(
    subscribeCollection<StaffMetric>("staff_metrics", (data) => {
      staffMetrics = data;
      emit();
    }, onError)
  );

  return () => {
    unsubs.forEach((unsub) => {
      try {
        unsub();
      } catch {
        // Abaikan saat teardown
      }
    });
  };
}

// ============================================================================
// CRUD Operasi: Products (K11 Inventory & POS Catalog)
// ============================================================================

export async function getProducts(): Promise<Product[]> {
  if (!isUsingFirestore() || !db) {
    return mockStore.getCollection("products");
  }
  try {
    const snap = await getDocs(collection(db, "products"));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Product));
  } catch (error) {
    console.warn("[Firestore] getProducts fallback:", error);
    return mockStore.getCollection("products");
  }
}

export async function saveProduct(product: Product): Promise<void> {
  mockStore.addDoc("products", product);
  if (isUsingFirestore() && db) {
    try {
      await setDoc(doc(db, "products", product.id), product);
    } catch (err) {
      console.warn("[Firestore] Gagal menyimpan product ke Firestore:", err);
    }
  }
}

export async function updateProduct(
  id: string,
  updates: Partial<Product>
): Promise<void> {
  mockStore.updateDoc("products", id, updates);
  if (isUsingFirestore() && db) {
    try {
      await updateDoc(doc(db, "products", id), updates as Record<string, unknown>);
    } catch (err) {
      console.warn("[Firestore] Gagal update product di Firestore:", err);
    }
  }
}

export async function deleteProduct(id: string): Promise<void> {
  mockStore.deleteDoc("products", id);
  if (isUsingFirestore() && db) {
    try {
      await deleteDoc(doc(db, "products", id));
    } catch (err) {
      console.warn("[Firestore] Gagal hapus product di Firestore:", err);
    }
  }
}

// ============================================================================
// CRUD Operasi: Transactions (K02, K03, K04, K09)
// ============================================================================

export async function getTransactions(): Promise<Transaction[]> {
  if (!isUsingFirestore() || !db) {
    return mockStore.getCollection("transactions");
  }
  try {
    const snap = await getDocs(
      query(collection(db, "transactions"), orderBy("createdAt", "desc"))
    );
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Transaction));
  } catch (error) {
    console.warn("[Firestore] getTransactions fallback:", error);
    return mockStore.getCollection("transactions");
  }
}

export async function addTransaction(
  transaction: Omit<Transaction, "id"> & { id?: string }
): Promise<Transaction> {
  const finalId =
    transaction.id ||
    `TRX-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
  const fullTx: Transaction = {
    ...transaction,
    id: finalId,
  };

  mockStore.addDoc("transactions", fullTx);

  if (isUsingFirestore() && db) {
    try {
      await setDoc(doc(db, "transactions", finalId), fullTx);
    } catch (err) {
      console.warn("[Firestore] Gagal menyimpan transaksi ke Firestore:", err);
    }
  }

  return fullTx;
}

export async function updateTransactionRating(
  id: string,
  customerRating: number
): Promise<void> {
  mockStore.updateDoc("transactions", id, { customerRating });

  if (isUsingFirestore() && db) {
    try {
      await updateDoc(doc(db, "transactions", id), { customerRating });
    } catch (err) {
      console.warn("[Firestore] Gagal update rating transaksi:", err);
    }
  }
}

// ============================================================================
// CRUD Operasi: Shifts (K01, K05, K10)
// ============================================================================

export async function getShifts(): Promise<Shift[]> {
  if (!isUsingFirestore() || !db) {
    return mockStore.getCollection("shifts");
  }
  try {
    const snap = await getDocs(
      query(collection(db, "shifts"), orderBy("closedAt", "desc"))
    );
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Shift));
  } catch (error) {
    console.warn("[Firestore] getShifts fallback:", error);
    return mockStore.getCollection("shifts");
  }
}

export async function addShift(
  shift: Omit<Shift, "id"> & { id?: string }
): Promise<Shift> {
  const finalId =
    shift.id ||
    `SFT-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const fullShift: Shift = {
    ...shift,
    id: finalId,
  };

  mockStore.addDoc("shifts", fullShift);

  if (isUsingFirestore() && db) {
    try {
      await setDoc(doc(db, "shifts", finalId), fullShift);
    } catch (err) {
      console.warn("[Firestore] Gagal menyimpan shift ke Firestore:", err);
    }
  }

  return fullShift;
}

// ============================================================================
// CRUD Operasi: Incidents (K06 System Uptime)
// ============================================================================

export async function getIncidents(): Promise<Incident[]> {
  if (!isUsingFirestore() || !db) {
    return mockStore.getCollection("incidents");
  }
  try {
    const snap = await getDocs(collection(db, "incidents"));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Incident));
  } catch (error) {
    console.warn("[Firestore] getIncidents fallback:", error);
    return mockStore.getCollection("incidents");
  }
}

export async function addIncident(
  incident: Omit<Incident, "id"> & { id?: string }
): Promise<Incident> {
  const finalId =
    incident.id ||
    `INC-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const fullInc: Incident = {
    ...incident,
    id: finalId,
  };

  mockStore.addDoc("incidents", fullInc);

  if (isUsingFirestore() && db) {
    try {
      await setDoc(doc(db, "incidents", finalId), fullInc);
    } catch (err) {
      console.warn("[Firestore] Gagal menyimpan incident ke Firestore:", err);
    }
  }

  return fullInc;
}

// ============================================================================
// CRUD Operasi: Staff Metrics (K07, K08, K12)
// ============================================================================

export async function getStaffMetrics(): Promise<StaffMetric[]> {
  if (!isUsingFirestore() || !db) {
    return mockStore.getCollection("staff_metrics");
  }
  try {
    const snap = await getDocs(collection(db, "staff_metrics"));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as StaffMetric));
  } catch (error) {
    console.warn("[Firestore] getStaffMetrics fallback:", error);
    return mockStore.getCollection("staff_metrics");
  }
}

export async function saveStaffMetric(metric: StaffMetric): Promise<void> {
  mockStore.addDoc("staff_metrics", metric);
  if (isUsingFirestore() && db) {
    try {
      await setDoc(doc(db, "staff_metrics", metric.id), metric);
    } catch (err) {
      console.warn("[Firestore] Gagal menyimpan staff metric ke Firestore:", err);
    }
  }
}

// ============================================================================
// Batch & Seeder Helpers
// ============================================================================

export async function batchSaveAllData(data: AppData): Promise<void> {
  // Selalu update mockStore terlebih dahulu untuk reaktivitas instan
  mockStore.setCollection("products", data.products);
  mockStore.setCollection("transactions", data.transactions);
  mockStore.setCollection("shifts", data.shifts);
  mockStore.setCollection("incidents", data.incidents);
  mockStore.setCollection("staff_metrics", data.staffMetrics);

  if (isUsingFirestore() && db) {
    try {
      // Tulis batch ke Firestore (max 500 per batch)
      const batch = writeBatch(db);

      data.products.forEach((p) => {
        batch.set(doc(db!, "products", p.id), p);
      });
      data.transactions.forEach((t) => {
        batch.set(doc(db!, "transactions", t.id), t);
      });
      data.shifts.forEach((s) => {
        batch.set(doc(db!, "shifts", s.id), s);
      });
      data.incidents.forEach((i) => {
        batch.set(doc(db!, "incidents", i.id), i);
      });
      data.staffMetrics.forEach((m) => {
        batch.set(doc(db!, "staff_metrics", m.id), m);
      });

      await batch.commit();
    } catch (err) {
      console.warn("[Firestore] Batch commit gagal, data tetap aktif di mockStore:", err);
    }
  }
}

export async function resetAllData(): Promise<void> {
  mockStore.resetStore();

  if (isUsingFirestore() && db) {
    try {
      const collections: FirestoreCollectionName[] = [
        "products",
        "transactions",
        "shifts",
        "incidents",
        "staff_metrics",
      ];
      for (const colName of collections) {
        const snap = await getDocs(collection(db, colName));
        const batch = writeBatch(db);
        snap.docs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
      }
    } catch (err) {
      console.warn("[Firestore] Gagal reset Firestore database:", err);
    }
  }
}
