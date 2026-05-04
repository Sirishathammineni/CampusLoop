import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyClA3BIwtLyRoMjcN-KaWvoZhyXA-JGtLk",
  authDomain: "campusloop-3ae02.firebaseapp.com",
  projectId: "campusloop-3ae02",
  storageBucket: "campusloop-3ae02.firebasestorage.app",
  messagingSenderId: "604112491402",
  appId: "1:604112491402:web:edecca239fc4746e0f6e73",
  measurementId: "G-P460LD32LK"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export async function addNotification(text){
  await addDoc(collection(db,"notifications"),{
    text:text,
    time:new Date().toLocaleString(),
    createdAt:Date.now()
  });
}