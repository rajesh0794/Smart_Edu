// src/utils/firestoreHelpers.js
// Lightweight wrappers around Firestore methods used in UI code.

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * Fetch a user document by uid (users/{uid}).
 * @param {string} uid
 * @returns {Promise<Object|null>}
 */
export const fetchUserById = async (uid) => {
  if (!uid) return null;
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

/**
 * Fetch collection items with optional where filters (simple helper).
 * @param {string} collectionName
 * @param {Array} filters - array of [field, op, value]
 */
export const fetchCollection = async (collectionName, filters = []) => {
  const colRef = collection(db, collectionName);
  let q = colRef;
  if (filters.length) {
    const whereClauses = filters.map(([field, op, value]) => where(field, op, value));
    q = query(colRef, ...whereClauses);
  }
  const snaps = await getDocs(q);
  return snaps.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/**
 * Add document to collection (auto id)
 * @param {string} collectionName
 * @param {Object} data
 */
export const addDocument = async (collectionName, data) => {
  const colRef = collection(db, collectionName);
  const payload = { ...data, createdAt: Timestamp.now() };
  const docRef = await addDoc(colRef, payload);
  return { id: docRef.id, ...payload };
};

/**
 * Set / overwrite a document at collection/docId
 * @param {string} collectionName
 * @param {string} docId
 * @param {Object} data
 */
export const setDocument = async (collectionName, docId, data) => {
  const ref = doc(db, collectionName, docId);
  await setDoc(ref, { ...data, updatedAt: Timestamp.now() }, { merge: true });
  return { id: docId, ...data };
};

/**
 * Update a document
 * @param {string} collectionName
 * @param {string} docId
 * @param {Object} updates
 */
export const updateDocument = async (collectionName, docId, updates) => {
  const ref = doc(db, collectionName, docId);
  await updateDoc(ref, { ...updates, updatedAt: Timestamp.now() });
  return true;
};
