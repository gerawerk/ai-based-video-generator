// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey:NEXT_PUBLIC_FIREBASE_API_KEY ,
  authDomain: "sixth-env-468422-g7.firebaseapp.com",
  projectId: "sixth-env-468422-g7",
  storageBucket: "sixth-env-468422-g7.firebasestorage.app",
  messagingSenderId: "34180817611",
  appId: "1:34180817611:web:bc323594aa32a97f98b14e",
  measurementId: "G-8X380TD831"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);