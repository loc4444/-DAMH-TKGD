let username = localStorage.getItem("username");

let email = localStorage.getItem("email");

if(username){

    document.getElementById("username").innerText = username;

}

if(email){

    document.getElementById("email").innerText = email;

}