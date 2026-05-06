import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage"; // <--- Ye line lazmi add karein

const firebaseConfig = {
  apiKey: "AIzaSyBR_RwQn2qeuliPE2rGy_eLzz-jsCL2ikw",
  authDomain: "real-estate-36864.firebaseapp.com",
  projectId: "real-estate-36864",
  storageBucket: "real-estate-36864.firebasestorage.app",
  messagingSenderId: "334051898787",
  appId: "1:334051898787:web:f9bd27f0a4644ac82a1616"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Storage aur isay export karein taakay CreateListing mein use ho sakay
export const storage = getStorage(app);