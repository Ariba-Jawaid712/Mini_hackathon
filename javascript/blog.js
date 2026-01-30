import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
   import { getDatabase,get,ref} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";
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

  const db = getDatabase(app)

 function GetPostData(){
     const user_ref = ref(db, 'post/')
    get(user_ref).then((snapshot)=>{
     const data = snapshot.val();
 
     let html = "";
     const table = document.querySelector('table')
     for(const key in data){
       const {title,post_content}= data[key]

       console.log(post_content);
       
 
      html += `
        <div class="post">
        <h2>${title}</h2>
        <p>
            ${post_content}
        </p>
        </div>
      `
     }
 
     table.innerHTML =html
 
 
    })
    }
 
 
    GetPostData()