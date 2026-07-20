// =======================
// Load Products
// =======================

const productList = document.getElementById("product-list");
const searchInput = document.querySelector(".search-box input");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Hiển thị sản phẩm
function displayProducts(productArray){

    if(!productList) return;

    productList.innerHTML = "";

    productArray.forEach(product=>{

        productList.innerHTML += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-name">
                ${product.name}
            </div>

            <div class="product-price">
                ${product.price}
            </div>

            <div class="product-bottom">

                <button
                    class="buy-btn"
                    onclick="buyNow(${product.id})">

                    Buy

                </button>

                <button
                    class="cart-btn"
                    onclick="addToCart(${product.id})">

                    <i class="fa-solid fa-cart-plus"></i>

                </button>

            </div>

        </div>

        `;

    });

}

// Load khi mở trang
displayProducts(products);

// =======================
// Search
// =======================

if(searchInput){

    searchInput.addEventListener("keyup",function(){

        let keyword = this.value.toLowerCase();

        let result = products.filter(product=>{

            return product.name.toLowerCase().includes(keyword);

        });

        displayProducts(result);

    });

}

// =======================
// Add To Cart
// =======================

function addToCart(id){

    const product = products.find(item => item.id === id);

    const exist = cart.find(item => item.id === id);

    if(exist){

        exist.quantity++;

    }else{

        cart.push({

            ...product,

            quantity:1

        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " đã được thêm vào giỏ hàng.");

}

// =======================
// Buy Now
// =======================

function buyNow(id){

    const product = products.find(item => item.id === id);

    localStorage.setItem("selectedProduct", JSON.stringify(product));

    window.location.href = "product.html";

}

// =======================
// Category
// =======================

const categories = document.querySelectorAll(".category-card");

categories.forEach(category=>{

    category.addEventListener("click",()=>{

        categories.forEach(item=>{

            item.classList.remove("active");

        });

        category.classList.add("active");

    });

});

// =======================
// Bottom Navigation
// =======================

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item=>{

    item.addEventListener("click",()=>{

        navItems.forEach(nav=>{

            nav.classList.remove("active");

        });

        item.classList.add("active");

    });

});