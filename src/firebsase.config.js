// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCb59h_8biiNW9m7aUAik6R-FK882DFZKo",
  authDomain: "note-2501-bbcbe.firebaseapp.com",
  projectId: "note-2501-bbcbe",
  storageBucket: "note-2501-bbcbe.firebasestorage.app",
  messagingSenderId: "1042540739257",
  appId: "1:1042540739257:web:014b45518310f3ebbb3968",
  measurementId: "G-SY9EWHF94X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
console.log(analytics)
export default app;