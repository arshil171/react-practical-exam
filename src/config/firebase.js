// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDpCx2iI3v-XzfYHrcll9NFNNlggAreGNo",
  authDomain: "react-practical-exam-6163f.firebaseapp.com",
  projectId: "react-practical-exam-6163f",
  storageBucket: "react-practical-exam-6163f.firebasestorage.app",
  messagingSenderId: "38798882669",
  appId: "1:38798882669:web:c8c22f190696b596be8c64"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


const auth = getAuth()

const provider = new GoogleAuthProvider()

export {auth , provider}