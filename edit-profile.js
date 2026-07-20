const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

nameInput.value = localStorage.getItem("username") || "";

emailInput.value = localStorage.getItem("email") || "";

document.getElementById("edit-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    localStorage.setItem("username", nameInput.value);

    localStorage.setItem("email", emailInput.value);

    alert("Profile updated successfully!");

    window.location.href = "profile.html";

});