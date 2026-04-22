var heading=document.getElementById("heading");
heading.innerHTML="<h1><h1>Product List</h1></h1>";

async function getProducts() {

    const response=await fetch('https://fakestoreapi.com/products')
    const products=await response.json()

var productCardList=document.getElementById("productCardContainer");
var productCards="";
for(var p of products){

    productCards=
    productCards+
    `
    <div class="product-card">
                <div class="product-image">
                            <img src="${p.image}" alt="${p.title}">
                </div>
                <div class="product-info">
                 <div class="title">$${p.title}</div>
                <div class="product-price">${p.price}</div>

    </div>
    </div>
    `;
 }
productCardList.innerHTML=productCards;




  
}
getProducts();