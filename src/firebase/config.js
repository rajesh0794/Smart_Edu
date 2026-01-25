import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// REPLACE THESE WITH YOUR KEYS FROM FIREBASE CONSOLE
const firebaseConfig = {
  apiKey: "AIzaSyCLmvvnzVYxxu2Z8eZiZqunu3gYI33RYkU", 
  authDomain: "smart-edu-80906.firebaseapp.com",
  projectId: "smart-edu-80906",
  storageBucket: "smart-edu-80906.firebasestorage.app",
  messagingSenderId: "653636509892",
  appId: "1:653636509892:web:11f075ee348fdfc94b2991"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };