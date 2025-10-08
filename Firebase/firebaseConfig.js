import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBXzfhzv2Dw8u81HKrePqpGlakL_K_S6bU",
  authDomain: "shopez-9b276.firebaseapp.com",
  projectId: "shopez-9b276",
  storageBucket: "shopez-9b276.firebasestorage.app",
  messagingSenderId: "994477923053",
  appId: "1:994477923053:web:0f97cd4939f0eda5b70ae4",
  measurementId: "G-0B8B5GM9R0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { auth };
