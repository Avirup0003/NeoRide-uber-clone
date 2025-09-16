import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  query,
  where,
  orderBy,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
  getDoc
} from 'firebase/firestore';

// Firebase configuration values are injected via Next.js env variables.
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

export interface RideDoc {
  id?: string;
  userId: string;
  driverId?: string;
  origin: string;
  destination: string;
  type: string;
  status: 'pending' | 'accepted' | 'completed';
  createdAt?: any;
}

/**
 * Create a new ride request document in the database. The ride is set
 * to a pending status by default and timestamped with the server
 * timestamp.
 */
export async function createRide(docData: Omit<RideDoc, 'id' | 'status' | 'createdAt'> & { status?: RideDoc['status'] }): Promise<RideDoc> {
  const ridesRef = collection(db, 'rides');
  const payload: any = {
    ...docData,
    status: docData.status ?? 'pending',
    createdAt: serverTimestamp()
  };
  const docRef = await addDoc(ridesRef, payload);
  const snap = await getDoc(docRef);
  const data = snap.data() as any;
  return {
    id: docRef.id,
    ...data,
    createdAt: Date.now()
  } as RideDoc;
}

/**
 * Fetch rides for a specific user. Results are ordered by creation time
 * descending so the most recent rides appear first.
 */
export async function getRidesForUser(userId: string): Promise<RideDoc[]> {
  const ridesRef = collection(db, 'rides');
  const q = query(ridesRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => {
    const data = d.data();
    return {
      id: d.id,
      ...(data as any),
      createdAt: data.createdAt?.toMillis() ?? Date.now()
    } as RideDoc;
  });
}

/**
 * Fetch rides assigned to a specific driver. Ordered by creation time
 * descending.
 */
export async function getRidesForDriver(driverId: string): Promise<RideDoc[]> {
  const ridesRef = collection(db, 'rides');
  const q = query(ridesRef, where('driverId', '==', driverId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => {
    const data = d.data();
    return {
      id: d.id,
      ...(data as any),
      createdAt: data.createdAt?.toMillis() ?? Date.now()
    } as RideDoc;
  });
}

/**
 * Fetch all pending rides (status === 'pending'). Ordered by creation
 * time ascending so drivers see the oldest requests first.
 */
export async function getPendingRides(): Promise<RideDoc[]> {
  const ridesRef = collection(db, 'rides');
  const q = query(ridesRef, where('status', '==', 'pending'), orderBy('createdAt'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => {
    const data = d.data();
    return {
      id: d.id,
      ...(data as any),
      createdAt: data.createdAt?.toMillis() ?? Date.now()
    } as RideDoc;
  });
}

/**
 * Get a single ride document by its ID. Returns null if not found.
 */
export async function getRideById(id: string): Promise<RideDoc | null> {
  const ridesRef = collection(db, 'rides');
  const docRef = doc(ridesRef, id);
  const snap = await getDoc(docRef);
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    id: snap.id,
    ...(data as any),
    createdAt: data.createdAt?.toMillis() ?? Date.now()
  } as RideDoc;
}

/**
 * Update a ride document. You can supply partial fields including
 * status and driverId. Returns the updated document.
 */
export async function updateRide(id: string, updates: Partial<RideDoc>): Promise<RideDoc> {
  const ridesRef = collection(db, 'rides');
  const docRef = doc(ridesRef, id);
  await updateDoc(docRef, updates as any);
  const snap = await getDoc(docRef);
  const data = snap.data();
  return {
    id: snap.id,
    ...(data as any),
    createdAt: data.createdAt?.toMillis() ?? Date.now()
  } as RideDoc;
}