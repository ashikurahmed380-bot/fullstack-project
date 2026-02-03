// Import Modules
const express = require("express");
const bodyParser = require("body-parser");

// Create App
const app = express();
const PORT = 3000;

// Middleware (Read Data)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Temporary Database
let users = [];

// ======================================
// FRONTEND (Home Page)
// ======================================
app.get("/", (req, res) => {
  res.send(`

<!DOCTYPE html>
<html>
<head>
<title>Register</title>

<style>
body{
  background:#f2f2f2;
  font-family:Arial;
}

.box{
  width:350px;
  background:white;
  margin:100px auto;
  padding:20px;
  border-radius:10px;
  box-shadow:0 0 10px gray;
}

input,button{
  width:100%;
  padding:10px;
  margin:8px 0;
}

button{
  background:green;
  color:white;
  border:none;
  cursor:pointer;
}

small{
  color:gray;
}
</style>

</head>

<body>

<div class="box">

<h2>Register</h2>

<input id="name" placeholder="Enter Name">

<input id="email" placeholder="Enter Email">

<input id="password" type="password" placeholder="Enter Password">

<small>
Password: Min 8 chars, Uppercase, Lowercase, Number, Symbol
</small>

<button onclick="register()">Register</button>

<p id="msg"></p>

</div>

<script>

// Frontend JS
function register(){

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  fetch("/register",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({name,email,password})
  })
  .then(res=>res.json())
  .then(data=>{
    document.getElementById("msg").innerText = data.message;
  });

}

</script>

</body>
</html>

  `);
});


// ======================================
// BACKEND (Register API)
// ======================================
app.post("/register", (req, res) => {

  let name = req.body.name;
  let email = req.body.email;
  let password = req.body.password;

  // Check empty fields
  if(!name || !email || !password){
    return res.json({
      message:"All fields are required"
    });
  }

  // Password Rule (Strong Password)
  const passwordRule =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;


  // Check Password
  if(!passwordRule.test(password)){
    return res.json({
      message:
      "Password must be 8+ chars with Upper, Lower, Number, Symbol"
    });
  }

  // Check Existing User
  let exist = users.find(u => u.email === email);

  if(exist){
    return res.json({
      message:"User already exists"
    });
  }

  // Save User
  let newUser = {
    id: users.length + 1,
    name,
    email,
    password
  };

  users.push(newUser);

  console.log("Users:", users);

  // Success Message
  res.json({
    message:"Registration Successful"
  });

});


// ======================================
// Show All Users (Testing)
// ======================================
app.get("/users", (req, res) => {
  res.json(users);
});


// ======================================
// Start Server
// ======================================
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
