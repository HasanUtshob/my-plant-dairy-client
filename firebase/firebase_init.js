// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9lmOmB6-_8N5eHyvwMzK7qKVB62VrUgM",
  authDomain: "my-plant-dairy.firebaseapp.com",
  projectId: "my-plant-dairy",
  storageBucket: "my-plant-dairy.firebasestorage.app",
  messagingSenderId: "372942133270",
  appId: "1:372942133270:web:f48a2c3e745e4dfa41fd37",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
