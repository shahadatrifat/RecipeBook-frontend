// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDyGt-e1buA3dJkgPJYJ7lyg0pPM0FkDwA",
  authDomain: "recipe-book-6032b.firebaseapp.com",
  projectId: "recipe-book-6032b",
  storageBucket: "recipe-book-6032b.firebasestorage.app",
  messagingSenderId: "730713925171",
  appId: "1:730713925171:web:ce7d571a65b8cf4b5f2546"
};

// Initialize Firebase
 const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);