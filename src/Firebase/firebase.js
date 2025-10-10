import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Reemplaza estos valores con los de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD3IdvcHD5DP752LKEIOIuiK0wZH_TAWvU",
  authDomain: "mi-app-68695.firebaseapp.com",
  projectId: "mi-app-68695",
  storageBucket: "mi-app-68695.firebasestorage.app",
  messagingSenderId: "419130767183",
  appId: "1:419130767183:web:bc0d0ec34fdbbfc426f73a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();