import { initializeApp, getApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, Auth } from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  getDocFromServer,
  writeBatch,
  Timestamp,
  Firestore,
} from "firebase/firestore";
// Import the config (our placeholder guarantees this compiles successfully)
import firebaseConfig from "../firebase-applet-config.json";

// Construct the final config with env vars
const finalFirebaseConfig = {
  ...firebaseConfig,
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || (firebaseConfig as any).apiKey
};

// Check if firebaseConfig is valid and populated
export const isCloudEnabled =
  finalFirebaseConfig &&
  typeof finalFirebaseConfig === "object" &&
  "apiKey" in finalFirebaseConfig &&
  Boolean((finalFirebaseConfig as any).apiKey);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;

if (isCloudEnabled) {
  try {
    app = getApps().length === 0 ? initializeApp(finalFirebaseConfig) : getApp();
    const dbId = (finalFirebaseConfig as any).firestoreDatabaseId;
    db = dbId ? getFirestore(app, dbId) : getFirestore(app);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
  } catch (error) {
    console.warn("Failed to initialize Live Firebase Services. Defaulting to local storage.", error);
  }
}

export { db, auth, googleProvider };

// STRICT ERROR HANDLING PATTERN AS SPECIFIED IN SKILL.md
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
  };
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const currentAuth = auth;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentAuth?.currentUser?.uid || null,
      email: currentAuth?.currentUser?.email || null,
      emailVerified: currentAuth?.currentUser?.emailVerified || null,
      isAnonymous: currentAuth?.currentUser?.isAnonymous || null,
      tenantId: currentAuth?.currentUser?.tenantId || null,
    },
    operationType,
    path,
  };
  console.error("Firestore Error Detailed Payload: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test live collection connection on launch
if (isCloudEnabled && db) {
  const testConnection = async () => {
    try {
      await getDocFromServer(doc(db, "test", "connection"));
    } catch (error) {
      if (error instanceof Error && error.message.includes("the client is offline")) {
        console.error("Firebase connection check: Client is offline. Verify network or database configuration.");
      }
    }
  };
  testConnection();
}

// Adapters for unified Cloud + Local storage experience
export interface SetupItem {
  id: string;
  name: string;
  car: string;
  track: string;
  notes: string;
  rawData: any; // The full parsed JSON from ACC
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  uploadedBy: string;
  uploadedByName: string;
  versionNote?: string;
}

export interface GuideItem {
  id: string;
  content: string;
  createdAt?: string | any;
  createdBy?: string;
  updatedAt: string | any;
  updatedBy: string;
  authorId?: string;
}

// Local storage keys
const LOCAL_SETUPS_KEY = "acc_setups_v1";
const LOCAL_GUIDES_KEY = "acc_guide_v1";

// Standalone offline helper
export function isOfflineError(err: any): boolean {
  if (!err) return false;
  const msg = (err.message || String(err)).toLowerCase();
  return msg.includes("offline") || msg.includes("could not reach") || msg.includes("unavailable") || msg.includes("network");
}

// Local storage fallback helpers
async function fetchSetupsLocal(): Promise<SetupItem[]> {
  const raw = localStorage.getItem(LOCAL_SETUPS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function decodeFirestoreValue(val: any): any {
  if (!val || typeof val !== "object") return null;
  if ("stringValue" in val) return val.stringValue;
  if ("integerValue" in val) return Number(val.integerValue);
  if ("doubleValue" in val) return Number(val.doubleValue);
  if ("booleanValue" in val) return Boolean(val.booleanValue);
  if ("timestampValue" in val) return val.timestampValue;
  if ("nullValue" in val) return null;
  if ("arrayValue" in val) {
    return Array.isArray(val.arrayValue?.values)
      ? val.arrayValue.values.map(decodeFirestoreValue)
      : [];
  }
  if ("mapValue" in val) {
    const out: Record<string, any> = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return null;
}

async function fetchCollectionViaRest<T>(collectionName: string): Promise<T[]> {
  if (typeof window === "undefined" || (import.meta as any).env?.VITEST) return [];
  const projectId = (finalFirebaseConfig as any).projectId || "pitwall-companion";
  const dbId = (finalFirebaseConfig as any).firestoreDatabaseId || "(default)";
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/${encodeURIComponent(dbId)}/documents/${encodeURIComponent(collectionName)}?pageSize=100`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    const docs = Array.isArray(data.documents) ? data.documents : [];
    return docs.map((d: any) => {
      const obj: Record<string, any> = { id: d.name?.split("/").pop() || "" };
      const fields = d.fields || {};
      for (const [k, v] of Object.entries(fields)) {
        obj[k] = decodeFirestoreValue(v);
      }
      return obj as T;
    });
  } catch (err) {
    console.warn(`REST fetch for ${collectionName} failed:`, err);
    return [];
  }
}


async function saveSetupsLocalBatch(newSetups: SetupItem[]): Promise<void> {
  if (newSetups.length === 0) return;
  const setups = await fetchSetupsLocal();
  // We use standard maps, but for extreme memory constraints as required, a normal loop over setups can work or a map
  const setupMap = new Map();
  for (let i = 0; i < setups.length; i++) {
    setupMap.set(setups[i].id, setups[i]);
  }
  for (let i = 0; i < newSetups.length; i++) {
    setupMap.set(newSetups[i].id, newSetups[i]);
  }
  localStorage.setItem(LOCAL_SETUPS_KEY, JSON.stringify(Array.from(setupMap.values())));
}

async function saveSetupLocal(setup: SetupItem): Promise<void> {
  const setups = await fetchSetupsLocal();
  const index = setups.findIndex((s) => s.id === setup.id);
  if (index >= 0) {
    setups[index] = setup;
  } else {
    setups.push(setup);
  }
  localStorage.setItem(LOCAL_SETUPS_KEY, JSON.stringify(setups));
}

async function deleteSetupLocal(id: string): Promise<void> {
  const setups = await fetchSetupsLocal();
  const filtered = setups.filter((s) => s.id !== id);
  localStorage.setItem(LOCAL_SETUPS_KEY, JSON.stringify(filtered));
}

async function saveGuideLocal(content: string, userId: string): Promise<void> {
  const raw = localStorage.getItem(LOCAL_GUIDES_KEY);
  let existingObj: GuideItem | null = null;
  if (raw) {
    try {
      existingObj = JSON.parse(raw) as GuideItem;
    } catch {}
  }
  const payload: GuideItem = {
    id: "active_guide",
    content,
    createdAt: existingObj?.createdAt || new Date().toISOString(),
    createdBy: existingObj?.createdBy || userId,
    updatedAt: new Date().toISOString(),
    updatedBy: userId,
    authorId: userId,
  };
  localStorage.setItem(LOCAL_GUIDES_KEY, JSON.stringify(payload));
}

async function fetchGuideLocal(): Promise<string | null> {
  const raw = localStorage.getItem(LOCAL_GUIDES_KEY);
  if (raw) {
    try {
      const guideObj = JSON.parse(raw) as GuideItem;
      return guideObj.content;
    } catch {
      return null;
    }
  }
  return null;
}

async function checkUsernameAvailableLocal(username: string): Promise<boolean> {
  if (!username || username.trim().length < 3) return false;
  const cleanUsername = username.trim();
  const raw = localStorage.getItem(LOCAL_PROFILES_KEY);
  const profiles: UserProfile[] = raw ? JSON.parse(raw) : [];
  return !profiles.some((p) => p.username.toLowerCase() === cleanUsername.toLowerCase());
}

async function saveUserProfileLocal(profile: UserProfile): Promise<void> {
  const raw = localStorage.getItem(LOCAL_PROFILES_KEY);
  const profiles: UserProfile[] = raw ? JSON.parse(raw) : [];
  const index = profiles.findIndex((p) => p.uid === profile.uid);
  if (index >= 0) {
    profiles[index] = profile;
  } else {
    profiles.push(profile);
  }
  localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(profiles));
}

async function fetchUserProfileLocal(uid: string): Promise<UserProfile | null> {
  const raw = localStorage.getItem(LOCAL_PROFILES_KEY);
  const profiles: UserProfile[] = raw ? JSON.parse(raw) : [];
  return profiles.find((p) => p.uid === uid) || null;
}

async function saveTunedSetupLocal(setup: SavedSetupItem): Promise<void> {
  const raw = localStorage.getItem(LOCAL_SAVED_SETUPS_KEY);
  const setups: SavedSetupItem[] = raw ? JSON.parse(raw) : [];
  const index = setups.findIndex((s) => s.id === setup.id);
  if (index >= 0) {
    setups[index] = setup;
  } else {
    setups.push(setup);
  }
  localStorage.setItem(LOCAL_SAVED_SETUPS_KEY, JSON.stringify(setups));
}

async function fetchTunedSetupsLocal(): Promise<SavedSetupItem[]> {
  const raw = localStorage.getItem(LOCAL_SAVED_SETUPS_KEY);
  return raw ? JSON.parse(raw) : [];
}

async function deleteTunedSetupLocal(id: string): Promise<void> {
  const raw = localStorage.getItem(LOCAL_SAVED_SETUPS_KEY);
  const setups: SavedSetupItem[] = raw ? JSON.parse(raw) : [];
  const filtered = setups.filter((s) => s.id !== id);
  localStorage.setItem(LOCAL_SAVED_SETUPS_KEY, JSON.stringify(filtered));
}

async function saveSetupRatingLocal(rating: SetupRatingItem): Promise<void> {
  const raw = localStorage.getItem(LOCAL_RATINGS_KEY);
  const ratings: SetupRatingItem[] = raw ? JSON.parse(raw) : [];
  const index = ratings.findIndex((r) => r.id === rating.id);
  if (index >= 0) {
    ratings[index] = rating;
  } else {
    ratings.push(rating);
  }
  localStorage.setItem(LOCAL_RATINGS_KEY, JSON.stringify(ratings));
}

async function fetchSetupRatingsLocal(setupId: string): Promise<SetupRatingItem[]> {
  const raw = localStorage.getItem(LOCAL_RATINGS_KEY);
  const ratings: SetupRatingItem[] = raw ? JSON.parse(raw) : [];
  return ratings.filter((r) => r.setupId === setupId);
}

async function fetchAllSetupRatingsLocal(): Promise<SetupRatingItem[]> {
  const raw = localStorage.getItem(LOCAL_RATINGS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function dbSaveSetup(setup: SetupItem): Promise<void> {
  const path = `setups/${setup.id}`;
  if (isCloudEnabled && db) {
    try {
      await setDoc(doc(db, "setups", setup.id), {
        ...setup,
        // Convert dates to serverTimestamp for proper cloud tracking
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, saving setup locally:", err);
        await saveSetupLocal(setup);
      } else {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    }
  } else {
    await saveSetupLocal(setup);
  }
}


export async function dbSaveSetupsBatch(setups: SetupItem[]): Promise<void> {
  if (!setups || setups.length === 0) return;

  if (isCloudEnabled && db) {
    try {
      const BATCH_SIZE = 500;
      for (let i = 0; i < setups.length; i += BATCH_SIZE) {
        const batchSetups = setups.slice(i, i + BATCH_SIZE);
        const batch = writeBatch(db);
        for (let j = 0; j < batchSetups.length; j++) {
          const setup = batchSetups[j];
          const docRef = doc(db, "setups", setup.id);
          batch.set(docRef, {
            ...setup,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        await batch.commit();
      }
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, saving setups locally:", err);
        await saveSetupsLocalBatch(setups);
      } else {
        handleFirestoreError(err, OperationType.WRITE, "setups (batch)");
      }
    }
  } else {
    await saveSetupsLocalBatch(setups);
  }
}

export async function dbFetchSetups(): Promise<SetupItem[]> {
  const path = "setups";
  if (isCloudEnabled && db) {
    try {
      const q = query(collection(db, "setups"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const items: SetupItem[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const createTime = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : data.createdAt;
        const updateTime = data.updatedAt instanceof Timestamp ? data.updatedAt.toDate().toISOString() : data.updatedAt;
        items.push({
          ...(data as SetupItem),
          id: data.id || docSnap.id,
          createdAt: createTime || new Date().toISOString(),
          updatedAt: updateTime || new Date().toISOString(),
        });
      });
      if (items.length > 0) return items;
      // Fallback: check unordered collection in case documents lack createdAt index field
      const plainSnap = await getDocs(collection(db, "setups"));
      plainSnap.forEach((docSnap) => {
        const data = docSnap.data();
        const createTime = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : data.createdAt;
        const updateTime = data.updatedAt instanceof Timestamp ? data.updatedAt.toDate().toISOString() : data.updatedAt;
        items.push({
          ...(data as SetupItem),
          id: data.id || docSnap.id,
          createdAt: createTime || new Date().toISOString(),
          updatedAt: updateTime || new Date().toISOString(),
        });
      });
      return items;
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, fetching setups locally:", err);
        return fetchSetupsLocal();
      }
      handleFirestoreError(err, OperationType.LIST, path);
      return [];
    }
  } else {
    const [restItems, localItems] = await Promise.all([
      fetchCollectionViaRest<SetupItem>("setups"),
      fetchSetupsLocal(),
    ]);
    const merged = new Map<string, SetupItem>();
    for (const item of restItems) if (item?.id) merged.set(item.id, item);
    for (const item of localItems) if (item?.id) merged.set(item.id, item);
    return Array.from(merged.values());
  }
}

export async function dbDeleteSetup(id: string): Promise<void> {
  const path = `setups/${id}`;
  if (isCloudEnabled && db) {
    try {
      await deleteDoc(doc(db, "setups", id));
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, deleting setup locally:", err);
        await deleteSetupLocal(id);
      } else {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    }
  } else {
    await deleteSetupLocal(id);
  }
}

export async function dbSaveGuide(content: string, userId: string = "anonymous"): Promise<void> {
  const path = "guides/active_guide";

  const localPayload: GuideItem = {
    id: "active_guide",
    content,
    updatedAt: new Date().toISOString(),
    updatedBy: userId,
    authorId: userId,
  };

  if (isCloudEnabled && db) {
    try {
      const docRef = doc(db, "guides", "active_guide");
      const docSnap = await getDoc(docRef);

      const dbPayload: GuideItem = {
        id: "active_guide",
        content,
        createdAt: (docSnap.exists() && docSnap.data().createdAt) ? docSnap.data().createdAt : serverTimestamp(),
        createdBy: (docSnap.exists() && docSnap.data().createdBy) ? docSnap.data().createdBy : userId,
        updatedAt: serverTimestamp() as unknown as string,
        updatedBy: userId,
        authorId: userId,
      };

      await setDoc(docRef, dbPayload, { merge: true });
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, saving guide locally:", err);
        await saveGuideLocal(content, userId);
      } else {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    }
  } else {
    await saveGuideLocal(content, userId);
  }
}

export async function dbFetchGuide(): Promise<string | null> {
  const path = "guides/active_guide";
  if (isCloudEnabled && db) {
    try {
      const docSnap = await getDoc(doc(db, "guides", "active_guide"));
      if (docSnap.exists()) {
        return docSnap.data().content as string;
      }
      return null;
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, fetching guide locally:", err);
        return fetchGuideLocal();
      }
      handleFirestoreError(err, OperationType.GET, path);
      return null;
    }
  } else {
    return fetchGuideLocal();
  }
}

// Authentication Helpers
export async function loginWithGoogle(): Promise<any> {
  if (isCloudEnabled && auth && googleProvider) {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      console.error("Google Auth Login failed:", error);
      throw error;
    }
  } else {
    // Local / development mockup user
    const mockUser = {
      uid: "mock_driver_lead_1",
      displayName: "Driver Lead",
      email: "test@example.com",
    };
    return mockUser;
  }
}

export async function logoutUser(): Promise<void> {
  if (isCloudEnabled && auth) {
    await signOut(auth);
  }
}

// DRIVER PROFILE & COMMUNITY ENGINE ENHANCEMENTS

export interface UserProfile {
  uid: string;
  username: string;
  pinnedSeriesCars: string[];
  claimedDriverId?: string;
  claimStatus?: "pending" | "approved" | "none";
  bio?: string;
}

export interface SavedSetupItem {
  id: string;
  parentSetupId: string;
  authorUsername: string;
  versionNote: string;
  isTeamWorkspace: boolean;
  car: string;
  track: string;
  notes: string;
  rawData: any;
  createdAt: string;
  updatedAt: string;
}

export interface SetupRatingItem {
  id: string;
  setupId: string;
  rating: number;
  tags: string[];
  username: string;
  userId: string;
  uid?: string;
  createdAt: string;
}

const LOCAL_PROFILES_KEY = "acc_user_profiles_v1";
const LOCAL_SAVED_SETUPS_KEY = "acc_saved_setups_v1";
const LOCAL_RATINGS_KEY = "acc_setup_ratings_v1";

// Helper: Check if custom sim username is unique
export async function dbCheckUsernameAvailable(username: string): Promise<boolean> {
  if (!username || username.trim().length < 3) return false;
  const cleanUsername = username.trim();
  
  if (isCloudEnabled && db) {
    try {
      const q = query(collection(db, "users"), where("username", "==", cleanUsername));
      const querySnapshot = await getDocs(q);
      return querySnapshot.empty;
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, checking username locally:", err);
        return checkUsernameAvailableLocal(username);
      }
      console.error("Failed to query username availability, defaulting to local uniqueness: ", err);
      return true;
    }
  } else {
    return checkUsernameAvailableLocal(username);
  }
}

// Helper: Save driver username profile
export async function dbSaveUserProfile(profile: UserProfile): Promise<void> {
  const path = `users/${profile.uid}`;
  if (isCloudEnabled && db) {
    try {
      await setDoc(doc(db, "users", profile.uid), {
        ...profile,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, saving user profile locally:", err);
        await saveUserProfileLocal(profile);
      } else {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    }
  } else {
    await saveUserProfileLocal(profile);
  }
}

// Helper: Fetch driver username profile
export async function dbFetchUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  if (isCloudEnabled && db) {
    try {
      const docSnap = await getDoc(doc(db, "users", uid));
      if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
      }
      return null;
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, fetching user profile locally:", err);
        return fetchUserProfileLocal(uid);
      }
      handleFirestoreError(err, OperationType.GET, path);
      return null;
    }
  } else {
    return fetchUserProfileLocal(uid);
  }
}

// Helper: Save custom tuned setup variant
export async function dbSaveTunedSetup(setup: SavedSetupItem): Promise<void> {
  const path = `savedSetups/${setup.id}`;
  if (isCloudEnabled && db) {
    try {
      await setDoc(doc(db, "savedSetups", setup.id), {
        ...setup,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, saving tuned setup locally:", err);
        await saveTunedSetupLocal(setup);
      } else {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    }
  } else {
    await saveTunedSetupLocal(setup);
  }
}

// Helper: Fetch custom tuned setup variant list
export async function dbFetchTunedSetups(): Promise<SavedSetupItem[]> {
  const path = "savedSetups";
  if (isCloudEnabled && db) {
    try {
      const q = query(collection(db, "savedSetups"));
      const querySnapshot = await getDocs(q);
      const items: SavedSetupItem[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const createTime = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : data.createdAt;
        const updateTime = data.updatedAt instanceof Timestamp ? data.updatedAt.toDate().toISOString() : data.updatedAt;
        items.push({
          ...(data as SavedSetupItem),
          createdAt: createTime || new Date().toISOString(),
          updatedAt: updateTime || new Date().toISOString(),
        });
      });
    return items;
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, fetching tuned setups locally:", err);
        return fetchTunedSetupsLocal();
      }
      handleFirestoreError(err, OperationType.LIST, path);
      return [];
    }
  } else {
    const [restItems, localItems] = await Promise.all([
      fetchCollectionViaRest<SavedSetupItem>("savedSetups"),
      fetchTunedSetupsLocal(),
    ]);
    const merged = new Map<string, SavedSetupItem>();
    for (const item of restItems) if (item?.id) merged.set(item.id, item);
    for (const item of localItems) if (item?.id) merged.set(item.id, item);
    return Array.from(merged.values());
  }
}

// Helper: Delete custom tuned setup variant
export async function dbDeleteTunedSetup(id: string): Promise<void> {
  const path = `savedSetups/${id}`;
  if (isCloudEnabled && db) {
    try {
      await deleteDoc(doc(db, "savedSetups", id));
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, deleting tuned setup locally:", err);
        await deleteTunedSetupLocal(id);
      } else {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    }
  } else {
    await deleteTunedSetupLocal(id);
  }
}

// Helper: Save community setup rating review
export async function dbSaveSetupRating(rating: SetupRatingItem): Promise<void> {
  const path = `setupRatings/${rating.id}`;
  if (isCloudEnabled && db) {
    try {
      await setDoc(doc(db, "setupRatings", rating.id), {
        ...rating,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, saving setup rating locally:", err);
        await saveSetupRatingLocal(rating);
      } else {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    }
  } else {
    await saveSetupRatingLocal(rating);
  }
}

// Helper: Fetch database ratings for setups
export async function dbFetchSetupRatings(setupId: string): Promise<SetupRatingItem[]> {
  const path = `setupRatings`;
  if (isCloudEnabled && db) {
    try {
      const q = query(collection(db, "setupRatings"), where("setupId", "==", setupId));
      const querySnapshot = await getDocs(q);
      const items: SetupRatingItem[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const createTime = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : data.createdAt;
        items.push({
          ...(data as SetupRatingItem),
          createdAt: createTime || new Date().toISOString(),
        });
      });
      return items;
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, fetching setup ratings locally:", err);
        return fetchSetupRatingsLocal(setupId);
      }
      handleFirestoreError(err, OperationType.LIST, path);
      return [];
    }
  } else {
    return fetchSetupRatingsLocal(setupId);
  }
}

// Helper: Fetch all ratings in bulk for fast aggregate indicators
export async function dbFetchAllSetupRatings(): Promise<SetupRatingItem[]> {
  const path = "setupRatings";
  if (isCloudEnabled && db) {
    try {
      const q = query(collection(db, "setupRatings"));
      const querySnapshot = await getDocs(q);
      const items: SetupRatingItem[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const createTime = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : data.createdAt;
        items.push({
          ...(data as SetupRatingItem),
          createdAt: createTime || new Date().toISOString(),
        });
      });
      return items;
    } catch (err) {
      if (isOfflineError(err)) {
        console.warn("Firestore is offline, fetching all setup ratings locally:", err);
        return fetchAllSetupRatingsLocal();
      }
      handleFirestoreError(err, OperationType.LIST, path);
      return [];
    }
  } else {
    const [restItems, localItems] = await Promise.all([
      fetchCollectionViaRest<SetupRatingItem>("setupRatings"),
      fetchAllSetupRatingsLocal(),
    ]);
    const merged = new Map<string, SetupRatingItem>();
    for (const item of restItems) if (item?.id) merged.set(item.id, item);
    for (const item of localItems) if (item?.id) merged.set(item.id, item);
    return Array.from(merged.values());
  }
}

// ---------------------------------------------------------------------------
// DRIVER IDENTITY VERIFICATION CLAIMS (Section 6.3 & 7.2)
// ---------------------------------------------------------------------------

function safeStorageGet(key: string, defaultVal: string = "[]"): string {
  if (typeof localStorage !== "undefined") {
    return localStorage.getItem(key) || defaultVal;
  }
  return (globalThis as any).__in_memory_storage?.[key] || defaultVal;
}

function safeStorageSet(key: string, val: string): void {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(key, val);
  } else {
    if (!(globalThis as any).__in_memory_storage) {
      (globalThis as any).__in_memory_storage = {};
    }
    (globalThis as any).__in_memory_storage[key] = val;
  }
}

export interface DriverClaimItem {
  id: string;
  userId: string;
  userEmail: string;
  driverId: string;
  driverName: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export async function dbCreateClaim(claim: DriverClaimItem): Promise<void> {
  const path = `claims/${claim.id}`;
  if (isCloudEnabled && db) {
    try {
      await setDoc(doc(db, "claims", claim.id), claim);
    } catch (err) {
      console.warn("Could not save claim to Firestore, saving to localStorage:", err);
    }
  }
  const existingStr = safeStorageGet("acc_driver_claims_v1", "[]");
  const existing = JSON.parse(existingStr) as DriverClaimItem[];
  safeStorageSet("acc_driver_claims_v1", JSON.stringify([...existing.filter(c => c.id !== claim.id), claim]));
}

export async function dbFetchPendingClaims(): Promise<DriverClaimItem[]> {
  if (isCloudEnabled && db) {
    try {
      const q = query(collection(db, "claims"), where("status", "==", "pending"));
      const snap = await getDocs(q);
      const items: DriverClaimItem[] = [];
      snap.forEach((d) => items.push(d.data() as DriverClaimItem));
      if (items.length > 0) return items;
    } catch (err) {
      console.warn("Could not fetch claims from Firestore, reading local:", err);
    }
  }
  const existingStr = safeStorageGet("acc_driver_claims_v1", "[]");
  return (JSON.parse(existingStr) as DriverClaimItem[]).filter(c => c.status === "pending");
}

export async function dbUpdateClaimStatus(claimId: string, driverId: string, userId: string, status: "approved" | "rejected"): Promise<void> {
  if (isCloudEnabled && db) {
    try {
      await updateDoc(doc(db, "claims", claimId), { status });
      if (status === "approved") {
        await setDoc(doc(db, "drivers", driverId), { uid: userId }, { merge: true });
        await setDoc(doc(db, "users", userId), { claimedDriverId: driverId, claimStatus: "approved" }, { merge: true });
      }
    } catch (err) {
      console.warn("Could not update claim status in Firestore:", err);
    }
  }
  const existingStr = safeStorageGet("acc_driver_claims_v1", "[]");
  const existing = JSON.parse(existingStr) as DriverClaimItem[];
  const updated = existing.map(c => c.id === claimId ? { ...c, status } : c);
  safeStorageSet("acc_driver_claims_v1", JSON.stringify(updated));
}

// ---------------------------------------------------------------------------
// SYNC RUN LOGS (Section 5.3 & 10.3)
// ---------------------------------------------------------------------------

export interface SyncRunLog {
  runId: string;
  startedAt: string;
  completedAt?: string;
  status: "success" | "partial" | "error";
  seriesId?: string;
  roundsCount?: number;
  docsWritten?: number;
  docsSkipped?: number;
  errors?: string[];
  changed?: boolean;
  hash?: string;
}

export async function dbFetchRecentSyncRuns(): Promise<SyncRunLog[]> {
  if (isCloudEnabled && db) {
    try {
      const q = query(collection(db, "syncRuns"), orderBy("startedAt", "desc"), limit(5));
      const snap = await getDocs(q);
      const items: SyncRunLog[] = [];
      snap.forEach((d) => items.push(d.data() as SyncRunLog));
      if (items.length > 0) return items;
    } catch (err) {
      console.warn("Could not fetch syncRuns from Firestore:", err);
    }
  }
  const existingStr = safeStorageGet("acc_sync_runs_v1", "[]");
  return JSON.parse(existingStr) as SyncRunLog[];
}

export function recordLocalSyncRun(run: SyncRunLog): void {
  const existingStr = safeStorageGet("acc_sync_runs_v1", "[]");
  const existing = JSON.parse(existingStr) as SyncRunLog[];
  safeStorageSet("acc_sync_runs_v1", JSON.stringify([run, ...existing.filter(r => r.runId !== run.runId)].slice(0, 10)));
}
