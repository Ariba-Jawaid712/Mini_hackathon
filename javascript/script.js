
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
   import { getAuth,signInWithEmailAndPassword,onAuthStateChanged,signOut } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
   import { getDatabase,set,ref,get,remove,update} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";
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

  const auth = getAuth(app)
  const db = getDatabase(app)

  const my_blog = document.querySelector('.my_blog')
  const login_page = document.querySelector('.login')


  onAuthStateChanged(auth,(user)=>{
    if(user){
      my_blog.classList.add('show')
      login_page.classList.add('hide')
    }else{
      my_blog.classList.remove('show')
      login_page.classList.remove('hide')
    }
  }
  )

  //singIn user//

  function SignInUser(){

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
     signInWithEmailAndPassword (auth,email,password).then((userCredinals)=>{
        console.log(userCredinals.user.uid);
     })
  }

  //signout logout//
  const Sign_btn = document.querySelector('#sign_in')
  Sign_btn.addEventListener('click' ,SignInUser)

  const sing_out_btn = document.querySelector('#logout')
  sing_out_btn.addEventListener('click' ,()=>{
    signOut(auth).then(()=>{
   //
    }).catch((error)=>{
      console.log("error" + error);
    })
  })


  // blog section code//

  const notifi = document.querySelector('.notifi')

  const add_post_btn = document.querySelector('#post_btn')

  function Add_Post(){
    const title = document.querySelector('#title').value;
    const post_content = document.querySelector('#post_content').value;
    const id = Math.floor(Math.random()*100)

    set(ref(db,'post/' + id),{
      title:title,
      post_content:post_content
    })
    notifi.innerHTML = "data Added"
    document.querySelector('#title').value="";
    document.querySelector('#post_content').value="";

  }

  add_post_btn.addEventListener('click',Add_Post)

  //get data from firebase db//

   function GetPostData(){
    const user_ref = ref(db, 'post/')
   get(user_ref).then((snapshot)=>{
    const data = snapshot.val();

    let html = "";
    const table = document.querySelector('table')
    for(const key in data){
      const {title,post_content}= data[key]

     html += `
       <tr> 
       <td><span class="postNumber"></span></td>
       <td>${title}</td>
          <td><button class="delete" onclick="delete_data(${key})">Delete</button></td>
           <td><button class="update" onclick="update_data(${key})">Update</button></td>
             </tr>
     `
    }

    table.innerHTML = html


   })

   
   }


   GetPostData()

   //delete data//

  window.delete_data = function(key){
  
   remove(ref(db,`post/${key}`))
   notifi.innerHtml = "data_deleted"
   GetPostData()
  }

  window.update_data = function (key) {
  const user_ref = ref(db, `post/${key}`);

  get(user_ref)
    .then((snapshot) => {
      if (snapshot.exists()) {
        document.querySelector("#title").value = snapshot.val().title;
        document.querySelector("#post_content").value = snapshot.val().post_content;
      } else {
        alert("Data not found");
      }
    })
    .catch((error) => {
      console.error(error);
    });

    const update_btn = document.querySelector('.update_btn')
      update_btn.classList.add('show')
      document.querySelector(`.post_btn`).classList.add('hide')

      update_btn.addEventListener('click',update_Form)
      function update_Form(){
        const title = document.querySelector('#title').value;
        const post_content = document.querySelector('#post_content').value;

        update(ref(db, `post/${key}`),{
          title:title,
          post_content:post_content
        })

        GetPostData()

        document.querySelector('#title').value="";
        document.querySelector('#post_content').value="";
  
      }
};



 
