// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNc5q-1i3RR9FK-jDThDNBi0UAYwe28BU",
  authDomain: "hobbyhub-app-server.firebaseapp.com",
  projectId: "hobbyhub-app-server",
  storageBucket: "hobbyhub-app-server.firebasestorage.app",
  messagingSenderId: "212127425744",
  appId: "1:212127425744:web:2aaaa58768919aef756ad5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);