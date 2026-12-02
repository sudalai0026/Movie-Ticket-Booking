import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDk03d0qLD8ixDfGTWOhYV9jRHcBNU5V4A",
  authDomain: "movie-ticket-booking-ae524.firebaseapp.com",
  projectId: "movie-ticket-booking-ae524",
  storageBucket: "movie-ticket-booking-ae524.firebasestorage.app",
  messagingSenderId: "469844950412",
  appId: "1:469844950412:web:d628c613a0a4ea59446aa9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);