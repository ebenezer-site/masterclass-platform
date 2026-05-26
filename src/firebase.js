import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

  apiKey: "AIzaSyDDYgT-F7INLuXcZo8RZByhYWY1Y3yClyc",

  authDomain: "masterclass-platform.firebaseapp.com",

  projectId: "masterclass-platform",

  storageBucket: "masterclass-platform.firebasestorage.app",

  messagingSenderId: "356821604680",

  appId: "1:356821604680:web:a50d989e0fb1553a947b7d",

  measurementId: "G-1HVMFPD86Q"

};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);