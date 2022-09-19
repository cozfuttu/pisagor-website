// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_API_KEY,
  authDomain: "pisagor-create-contract.firebaseapp.com",
  projectId: "pisagor-create-contract",
  storageBucket: "pisagor-create-contract.appspot.com",
  messagingSenderId: "399153822778",
  appId: "1:399153822778:web:364203cbb31b246668c903",
  measurementId: "G-SZNX9MYDNM",
};

// Initialize Firebase

const initializeFirebase = () => {
  const app = initializeApp(firebaseConfig);
  getAnalytics(app);
  getFirestore(app);
};

export default initializeFirebase;
