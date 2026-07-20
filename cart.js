let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartList = document.getElementById("cart-list");

const totalPrice = document.getElementById("total-price");

function renderCart(){

    cartList.innerHTML="";

    let total=0;

    cart.forEach((item,index)=>{

        let price=parseInt(item.price.replace(/\D/g,""));

        total+=price*item.quantity;

        cartList.innerHTML+=`

        <div class="cart-item">

            <img src="${item.image}">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <div class="cart-price">${item.price}</div>

                <div class="quantity">

                    <button onclick="minus(${index})">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="plus(${index})">+</button>

                </div>

                <span class="remove"

                onclick="removeItem(${index})">

                Remove

                </span>

            </div>

        </div>

        `;

    });

    totalPrice.innerText=total.toLocaleString()+"đ";

}

function plus(index){

    cart[index].quantity++;

    save();

}

function minus(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }

    save();

}

function removeItem(index){

    cart.splice(index,1);

    save();

}

function save(){

    localStorage.setItem("cart",JSON.stringify(cart));

    renderCart();

}

renderCart();