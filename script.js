let cart = [];
let total = 0;


/* ADD ITEM TO CART */

function addCart(name, price){

cart.push({
name: name,
price: price
});

updateCart();

}


/* REMOVE ITEM */

function removeItem(index){

cart.splice(index,1);

updateCart();

}


/* UPDATE CART */

function updateCart(){

let cartItems = document.getElementById("cartItems");
let count = document.getElementById("count");
let totalDisplay = document.getElementById("total");

cartItems.innerHTML = "";

total = 0;


if(cart.length===0){

cartItems.innerHTML = `
<p style="text-align:center;color:gray;">
Cart is Empty 🛒
</p>
`;

count.innerText = 0;
totalDisplay.innerText = 0;

return;

}


cart.forEach((item,index)=>{

total += item.price;

cartItems.innerHTML += `

<div class="item">

<div>

<h4>${item.name}</h4>

<p>₹${item.price}</p>

</div>

<button class="remove-btn"
onclick="removeItem(${index})">

❌

</button>

</div>

`;

});


count.innerText = cart.length;

totalDisplay.innerText = total;

}


/* LOAD EMPTY CART WHEN PAGE OPENS */

window.onload = function(){

updateCart();

}