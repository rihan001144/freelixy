import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "freelixyai",
  "appId": "1:250243704411:web:b94474037f0ffb4baa017e",
  "storageBucket": "freelixyai.firebasestorage.app",
  "apiKey": "AIzaSyCotG2o9idEfpBaRtmerzEmuT3e7VjbB_w",
  "authDomain": "freelixyai.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "250243704411"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
