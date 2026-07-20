let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(item => {

    let price = parseInt(item.price.replace(/\D/g,""));

    total += price * item.quantity;

});

document.getElementById("checkout-total").innerText =
    total.toLocaleString() + "đ";

document.getElementById("checkout-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Order placed successfully!");

    localStorage.removeItem("cart");

    window.location.href = "success.html";

});