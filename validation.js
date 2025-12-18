function validateUser(){
let username=document.getElementById("username").value;
let password=document.getElementById("password").value;
let users=[];
let user1={username:"anu@gmail.com",password:"anu123"};
let user2={username:"ram@gmail.com",password:"ram123"};
let user3={username:"sri@gmail.com",password:"sri123"}
users.push(user1);
users.push(user2);
users.push(user3);
console.log(users);
if(username=="admin@gmail.com"&& password==="admin123")
{
   sessionStorage.setItem("user",username);
     return true;
     alert("Login Successfully");
}
else
{
    alert("Invalid credentials");
    return false;
}
}
