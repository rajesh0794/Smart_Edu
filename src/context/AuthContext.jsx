import React, { createContext, useCallback, useEffect, useState } from 'react';
import { auth, db } from '../firebase/config';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export const AuthContext = createContext();

const resolveUserRole = async (currentUser) => {
  try {
    const userRef = doc(db, 'users', currentUser.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists() && userSnap.data().role) {
      return userSnap.data().role;
    }

    // Fallback lookups matching the project's Firestore seed collections
    if (currentUser.email) {
      const checks = [
        { collection: 'admins', role: 'admin' },
        { collection: 'principals', role: 'principal' },
        { collection: 'teachers', role: 'teacher' },
        { collection: 'students', role: 'parent' },
      ];
      for (const check of checks) {
        try {
          const snap = await getDoc(doc(db, check.collection, currentUser.email));
          if (snap.exists()) {
            return check.role;
          }
        } catch {
          // Ignore individual collection lookup failures (e.g., rules)
        }
      }
    }
  } catch (error) {
    console.error('Error fetching role:', error);
  }
  return 'guest';
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setLoading(true);
        const resolvedRole = await resolveUserRole(currentUser);
        setUser(currentUser);
        setRole(resolvedRole);
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const refreshRole = useCallback(async (currentUser = auth.currentUser) => {
    if (!currentUser) {
      setRole(null);
      return null;
    }
    const resolvedRole = await resolveUserRole(currentUser);
    setRole(resolvedRole);
    return resolvedRole;
  }, []);

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
    } finally {
      setRole(null);
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, loading, logout, setRole, refreshRole }}>
      {children}
    </AuthContext.Provider>
  );
};
