 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
   import {getAuth, createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
   
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDGfyvCsmsa-K6HGIItSHS4gBQizersglw",
    authDomain: "fireblog-c4f69.firebaseapp.com",
    projectId: "fireblog-c4f69",
    storageBucket: "fireblog-c4f69.firebasestorage.app",
    messagingSenderId: "203177302054",
    appId: "1:203177302054:web:c76734ad501ae28bf12ee7"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);


const auth = getAuth();

window.SignUpUser = function () {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredentials) => {
      console.log(userCredentials.user.uid);
      alert("Signup successful!");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};

