// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBmFcF2E2oq_LLX5gxLFpINxtikCUCHCY",
  authDomain: "mi-ecommerce-reactjs-b7c86.firebaseapp.com",
  projectId: "mi-ecommerce-reactjs-b7c86",
  storageBucket: "mi-ecommerce-reactjs-b7c86.firebasestorage.app",
  messagingSenderId: "485903900823",
  appId: "1:485903900823:web:767514d62296a889a849d2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)