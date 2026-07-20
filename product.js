// Lấy sản phẩm được chọn
const product = JSON.parse(localStorage.getItem("selectedProduct"));

if(product){

    document.getElementById("product-image").src = product.image;
    document.getElementById("product-name").innerText = product.name;
    document.getElementById("product-price").innerText = product.price;

    document.querySelector(".description").innerText = product.description;

}

// Thêm vào giỏ hàng
document.getElementById("add-cart").onclick = function(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find(item => item.id === product.id);

    if(exist){

        exist.quantity++;

    }else{

        cart.push({
            ...product,
            quantity:1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Đã thêm vào giỏ hàng!");

};

// Mua ngay
document.getElementById("buy-now").onclick = function(){

    localStorage.setItem("buyNow", JSON.stringify(product));

    window.location.href = "checkout.html";

}; 
document.getElementById("favorite-btn").onclick = function () {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exist = favorites.find(item => item.id === product.id);

    if (!exist) {

        favorites.push(product);

        localStorage.setItem("favorites", JSON.stringify(favorites));

        // Đổi icon thành tim đặc
        this.classList.remove("fa-regular");
        this.classList.add("fa-solid");

        alert("Đã thêm vào danh sách yêu thích!");

    } else {

        alert("Sản phẩm đã có trong danh sách yêu thích.");

    }

};