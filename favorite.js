let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const favoriteList = document.getElementById("favorite-list");

function renderFavorite(){

    favoriteList.innerHTML="";

    if(favorites.length===0){

        favoriteList.innerHTML=`
            <p style="text-align:center;padding:40px;color:#888;">
                No favorite products yet.
            </p>
        `;

        return;

    }

    favorites.forEach((item,index)=>{

        favoriteList.innerHTML += `

        <div class="favorite-item">

            <img src="${item.image}">

            <div class="favorite-info">

                <h3>${item.name}</h3>

                <div class="favorite-price">${item.price}</div>

                <span
                    class="remove-favorite"
                    onclick="removeFavorite(${index})">

                    Remove

                </span>

            </div>

        </div>

        `;

    });

}

function removeFavorite(index){

    favorites.splice(index,1);

    localStorage.setItem("favorites",JSON.stringify(favorites));

    renderFavorite();

}

renderFavorite();
function addFavorite(product){

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let exist = favorites.find(item => item.id === product.id);

    if(!exist){

        favorites.push(product);

        localStorage.setItem("favorites", JSON.stringify(favorites));

        alert("Added to Favorite ❤️");

    }else{

        alert("This product is already in Favorites.");

    }

}