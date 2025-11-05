// fire.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVeTosriw0TmbHKEqVGZ5nLgXsKoky-zI",
  authDomain: "clientwebb.firebaseapp.com",
  projectId: "clientwebb",
  storageBucket: "clientwebb.firebasestorage.app",
  messagingSenderId: "110199676063",
  appId: "1:110199676063:web:41b05f3eedd3f2721696aa"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Export
export { db, collection, addDoc };
