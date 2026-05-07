import { collection, doc, addDoc, getDocs, onSnapshot, query, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

export enum FirestoreOperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: FirestoreOperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: FirestoreOperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface TreeData {
  id?: string;
  location: { lat: number; lng: number };
  speciesId: string;
  type: 'tree' | 'pit';
  health: string;
  girth: number;
  creatorId: string;
  createdAt: any;
  note?: string;
}

const TREES_COLLECTION = 'trees';

export const addTree = async (data: Omit<TreeData, 'id' | 'creatorId' | 'createdAt'>) => {
  if (!auth.currentUser) throw new Error('User not authenticated');
  
  try {
    const docRef = await addDoc(collection(db, TREES_COLLECTION), {
      ...data,
      creatorId: auth.currentUser.uid,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, FirestoreOperationType.CREATE, TREES_COLLECTION);
  }
};

export const subscribeToTrees = (callback: (trees: TreeData[]) => void) => {
  try {
    return onSnapshot(collection(db, TREES_COLLECTION), (snapshot) => {
      const trees: TreeData[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as TreeData));
      callback(trees);
    }, (error) => {
      handleFirestoreError(error, FirestoreOperationType.GET, TREES_COLLECTION);
    });
  } catch (error) {
    handleFirestoreError(error, FirestoreOperationType.GET, TREES_COLLECTION);
  }
};
