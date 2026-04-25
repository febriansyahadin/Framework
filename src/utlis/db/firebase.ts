// import the funnction you need from the SDKs you need
import { initializeApp } from "firebase/app";
// Todo: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

//your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBePiTvurrMihm3NvKigyKiM8-VwaxgdWk",
  authDomain: "framework-next-14252.firebaseapp.com",
  projectId: "framework-next-14252",
  storageBucket: "framework-next-14252.firebasestorage.app",
  messagingSenderId: "779392955859",
  appId: "1:779392955859:web:f6fdbd27c8b25eb9f72b26"
};

//initialize firebase
const app = initializeApp(firebaseConfig);

export default app;