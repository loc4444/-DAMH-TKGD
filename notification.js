const notifications = [

{

title:"Welcome!",

message:"Welcome to THE GIOI DI DONG. Have a great shopping experience.",

time:"Today"

},

{

title:"Order Successful",

message:"Your order has been placed successfully.",

time:"Yesterday"

},

{

title:"Special Offer",

message:"Get up to 20% OFF on selected products this week.",

time:"2 days ago"

}

];

const list = document.getElementById("notification-list");

notifications.forEach(item=>{

list.innerHTML += `

<div class="notification-item">

<i class="fa-solid fa-bell"></i>

<div class="notification-text">

<h4>${item.title}</h4>

<p>${item.message}</p>

<div class="notification-time">${item.time}</div>

</div>

</div>

`;

});