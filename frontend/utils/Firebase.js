import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginbuybuddy.firebaseapp.com",
  projectId: "loginbuybuddy",
  storageBucket: "loginbuybuddy.firebasestorage.app",
  messagingSenderId: "650238496854",
  appId: "1:650238496854:web:94684a9ee177e390892bf7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()
provider.setCustomParameters({
  prompt: "select_account"  
});

export {auth, provider}
