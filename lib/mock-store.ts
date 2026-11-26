/**
 * lib/mock-store.ts
 * In-memory reactive store fallback dengan listener onSnapshot
 * Memastikan reaktivitas 100% untuk presentasi, demo, dan pengujian
 * meskipun Firebase .env.local belum dikonfigurasi.
 */

import type {
  Product,
  Transaction,
  Shift,
  Incident,
  StaffMetric,
  AppData,
  FirestoreCollectionName,
} from "@/types/bsc";

type CollectionListener<T> = (data: T[]) => void;
type AllDataListener = (data: AppData) => void;

interface StoreState {
  products: Product[];
  transactions: Transaction[];
  shifts: Shift[];
  incidents: Incident[];
  staff_metrics: StaffMetric[];
}

const LOCAL_STORAGE_KEY = "kasirion_bsc_mock_store";

class MockStore {
  private state: StoreState = {
    products: [],
    transactions: [],
    shifts: [],
    incidents: [],
    staff_metrics: [],
  };

  private collectionListeners: {
    products: Set<CollectionListener<Product>>;
    transactions: Set<CollectionListener<Transaction>>;
    shifts: Set<CollectionListener<Shift>>;
    incidents: Set<CollectionListener<Incident>>;
    staff_metrics: Set<CollectionListener<StaffMetric>>;
  } = {
    products: new Set(),
    transactions: new Set(),
    shifts: new Set(),
    incidents: new Set(),
    staff_metrics: new Set(),
  };

  private allListeners: Set<AllDataListener> = new Set();
  private isLoadedFromStorage = false;

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.state = {
          products: Array.isArray(parsed.products) ? parsed.products : [],
          transactions: Array.isArray(parsed.transactions)
            ? parsed.transactions
            : [],
          shifts: Array.isArray(parsed.shifts) ? parsed.shifts : [],
          incidents: Array.isArray(parsed.incidents) ? parsed.incidents : [],
          staff_metrics: Array.isArray(parsed.staff_metrics)
            ? parsed.staff_metrics
            : [],
        };
        this.isLoadedFromStorage = true;
      }
    } catch {
      // Abaikan jika localStorage tidak dapat diakses
    }
  }

  private saveToStorage(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify(this.state)
      );
    } catch {
      // Abaikan jika quota penuh / private mode
    }
  }

  private notifyCollection<K extends FirestoreCollectionName>(
    name: K
  ): void {
    const data = [...this.state[name]];
    const listeners = this.collectionListeners[name] as unknown as Set<
      (items: unknown[]) => void
    >;
    listeners.forEach((listener) => {
      try {
        listener(data);
      } catch (err) {
        console.error(`[MockStore] Error pada listener ${name}:`, err);
      }
    });

    this.notifyAll();
  }

  private notifyAll(): void {
    const fullData = this.getAllData();
    this.allListeners.forEach((listener) => {
      try {
        listener(fullData);
      } catch (err) {
        console.error("[MockStore] Error pada listener allData:", err);
      }
    });
  }

  // --- Read Operations ---
  public getCollection<K extends FirestoreCollectionName>(
    name: K
  ): StoreState[K] {
    return [...this.state[name]] as StoreState[K];
  }

  public getAllData(): AppData {
    return {
      products: [...this.state.products],
      transactions: [...this.state.transactions],
      shifts: [...this.state.shifts],
      incidents: [...this.state.incidents],
      staffMetrics: [...this.state.staff_metrics],
    };
  }

  // --- Write Operations ---
  public setCollection<K extends FirestoreCollectionName>(
    name: K,
    items: StoreState[K]
  ): void {
    this.state[name] = [...items] as StoreState[K];
    this.saveToStorage();
    this.notifyCollection(name);
  }

  public addDoc<K extends FirestoreCollectionName>(
    name: K,
    item: StoreState[K][number]
  ): StoreState[K][number] {
    const existingIndex = (this.state[name] as Array<{ id: string }>).findIndex(
      (d) => d.id === item.id
    );
    if (existingIndex >= 0) {
      (this.state[name] as Array<unknown>)[existingIndex] = item;
    } else {
      (this.state[name] as Array<unknown>).unshift(item);
    }
    this.saveToStorage();
    this.notifyCollection(name);
    return item;
  }

  public updateDoc<K extends FirestoreCollectionName>(
    name: K,
    id: string,
    updates: Partial<StoreState[K][number]>
  ): boolean {
    const items = this.state[name] as Array<{ id: string }>;
    const index = items.findIndex((item) => item.id === id);
    if (index >= 0) {
      items[index] = { ...items[index], ...updates };
      this.saveToStorage();
      this.notifyCollection(name);
      return true;
    }
    return false;
  }

  public deleteDoc<K extends FirestoreCollectionName>(
    name: K,
    id: string
  ): boolean {
    const items = this.state[name] as Array<{ id: string }>;
    const initialLength = items.length;
    (this.state[name] as Array<{ id: string }>) = items.filter(
      (item) => item.id !== id
    );
    if (this.state[name].length !== initialLength) {
      this.saveToStorage();
      this.notifyCollection(name);
      return true;
    }
    return false;
  }

  public clearCollection<K extends FirestoreCollectionName>(name: K): void {
    (this.state[name] as unknown[]) = [];
    this.saveToStorage();
    this.notifyCollection(name);
  }

  public resetStore(): void {
    this.state = {
      products: [],
      transactions: [],
      shifts: [],
      incidents: [],
      staff_metrics: [],
    };
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(LOCAL_STORAGE_KEY);
      } catch {
        // Abaikan
      }
    }
    (Object.keys(this.collectionListeners) as FirestoreCollectionName[]).forEach(
      (k) => this.notifyCollection(k)
    );
  }

  // --- Real-time Listeners (onSnapshot equivalent) ---
  public subscribeCollection<K extends FirestoreCollectionName>(
    name: K,
    callback: (items: StoreState[K]) => void
  ): () => void {
    const listeners = this.collectionListeners[name] as unknown as Set<
      (items: unknown[]) => void
    >;
    listeners.add(callback as (items: unknown[]) => void);

    // Langsung kirim state saat ini secara asinkron/sinkron
    callback([...this.state[name]] as StoreState[K]);

    return () => {
      listeners.delete(callback as (items: unknown[]) => void);
    };
  }

  public subscribeAll(callback: AllDataListener): () => void {
    this.allListeners.add(callback);
    callback(this.getAllData());

    return () => {
      this.allListeners.delete(callback);
    };
  }

  public hasStoredData(): boolean {
    return (
      this.isLoadedFromStorage &&
      (this.state.products.length > 0 ||
        this.state.transactions.length > 0 ||
        this.state.shifts.length > 0)
    );
  }
}

// Singleton instance
export const mockStore = new MockStore();
