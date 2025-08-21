// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA06EVfXTPFHtU94Jo4sibSuNWBq9KDBTc",
  authDomain: "lsky-2fef5.firebaseapp.com",
  projectId: "lsky-2fef5",
  storageBucket: "lsky-2fef5.firebasestorage.app",
  messagingSenderId: "17757116418",
  appId: "1:17757116418:web:8e337656b99d26acff2f1b",
  measurementId: "G-RF8NGF2JD2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);