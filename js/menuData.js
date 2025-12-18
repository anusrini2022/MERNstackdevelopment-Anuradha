let cartInfo=[];
const PRICE=100;
let recipesData = [];
let isDataLoaded = false;



function fetchData()
{
fetch('https://dummyjson.com/recipes')
.then((res)=>res.json())
.then((data)=>{
let fooditems=data;
console.log(fooditems);
showData(fooditems)
})
}
document.getElementById("user").innerHTML=sessionStorage.getItem("user");
let currentUser = sessionStorage.getItem("user")

if(!currentUser){
    alert("Please login ")
    window.location.href="login.html";
}
function searchData(){
 let searchitem=document.getElementById("search").value.toLowerCase();  
 //alert(serachitem);
document.getElementById("food-container").style.display="none";
document.getElementById("searcheditem-container").style.display="flex";
fetch('https://dummyjson.com/recipes')
.then(res => res.json())
.then(data=>{
  let result=[];
  result=data.recipes.filter((item)=>item.name.toLowerCase().includes(searchitem));
    console.log(result);
    result.forEach((item) => {
    let div=document.createElement("div");
    let p=document.createElement("p");
    let divText=document.createTextNode(item.name)
     p.className="bg-blue-500 text-white"
    p.appendChild(divText);
  div.className="w-50 h-70 border border-indigo-600 bg-violet-400 rounded-md shadow-2xs -bg-green-400 m-2"
    let image=document.createElement("img");
    image.src=item.image;
    image.className="w-100% text-center bg-white"
    div.appendChild(image);
    div.appendChild(p);

    let button =document.createElement("button");
    button.textContent="addtocart";
    button.className="bg-green-400 text-white p-2"
    div.appendChild(button)

    
    button.addEventListener("click",()=>{cartItems(item)})
    document.getElementById("searcheditem-container").appendChild(div);
       result=[];
       result.length=0;
    //document.body.appendChild(div);
    
 });

});
}
function showData(){
document.getElementById("food-container").style.display="flex";
document.getElementById("searcheditem-container").style.display="none";
document.getElementById("cart-container").style.display="none";
document.getElementById("order").style.display="none";
document.getElementById("payment-container").style.display="none";
document.getElementById("showorder").style.display="none";


if (isDataLoaded) return;
fetch('https://dummyjson.com/recipes')
.then((res)=>res.json())
.then((data)=>{
console.log(data);
recipesData = data.recipes;
      renderFoodItems(recipesData);
      isDataLoaded = true;
});
}
function renderFoodItems(data){
data.forEach((item) => {
   
    let div=document.createElement("div");
   
    let p=document.createElement("p");
    let divText=document.createTextNode(item.name)
    p.appendChild(divText);
    p.className="bg-blue-500 text-white"
   //div.className="w-50 h-40 border bg-green-400 m-2"
   div.className="w-50 h-70 border border-indigo-600 bg-violet-400 rounded-md shadow-2xs -bg-green-400 m-2"
    let image=document.createElement("img");
    image.src=item.image;
    //image.className="w-100% text-center bg-white"
    image.className = "w-full h-42 object-cover bg-white rounded";

    div.appendChild(image);
    div.appendChild(p);

    let button =document.createElement("button");
    button.textContent="addtocart";
    button.className="bg-green-400 text-white p-2 m-1 h-10"
    div.appendChild(button)
    
    
    button.addEventListener("click",()=>{cartItems(item)})
    document.getElementById("food-container").appendChild(div);
    //document.body.appendChild(div);
    
});
   

}

function cartItems(item){
     let result=cartInfo.find((cartitem)=> cartitem.name===item.name)
   if(result==undefined)
   {
   // alert("Added to cart");
  var cartMessage=document.getElementById("cart-message");
  cartMessage.style.display="block";
  cartMessage.innerHTML="Added to cart";
  setInterval(()=>{
   cartMessage.style.display="none";
  },2000)
 
    let itemprice=""
function getRandomPrice(min = 100, max = 400) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// assign price ONLY ONCE
//if (!item.price) {
  itemprice = getRandomPrice();
  console.log(itemprice);
//}
    cartInfo.push({name:item.name,qty:1,price:getRandomPrice(),image:item.image});
    console.log(cartInfo);
   
}
else{
    alert("Item already added in cart");
}
}

function showCart()
{
    document.getElementById("food-container").style.display="none";
    document.getElementById("cart-container").style.display="flex";
    document.getElementById("order").style.display="block";
    document.getElementById("payment-container").style.display="none";
    document.getElementById("showorder").style.display="none";
    
    let total=0;
     let list=document.getElementById("cart-container");
     list.innerHTML='';
  cartInfo.forEach((cartItem,i)=>{
       
        // let div=document.createElement("div");
        // let divContent=document.createTextNode(cartItem.name);
        // div.appendChild(divContent);
        // document.getElementById("cart-container").appendChild(div);
        
        total=total+cartItem.qty*cartItem.price;
       
       
        list.innerHTML+=`
          <div  class="w-70 h-70 border border-indigo-600 rounded-md shadow-2xs -bg-green-400 m-2">
          <img src=${cartItem.image} class="w-100% text-center bg-white">
          
           <p class="bg-blue-500 text-white">${cartItem.name} </p>
           <div class="flex bg-blue-500 text-white gap-2 ">
           <button onclick=updateQty(${i},1) class="bg-green-400 text-white border border-black-400 w-10">+</button>
            ${cartItem.qty}
           
            <button onclick=updateQty(${i},-1) class="bg-green-400 text-white border border-black-400 w-10 ">- </button>
            <span class="mx-8">Rs${cartItem.price} </span>
            </div>
            </div>
           
        `
    })
    document.getElementById("total").innerHTML="Total Amount is:"+total
}

function updateQty(index,change)
{
    console.log("Addding/removing item",index);
    cartInfo[index].qty+=change;
    console.log(cartInfo);
    showCart();

}

function placeOrder(){
document.getElementById("food-container").style.display="none";
document.getElementById("searcheditem-container").style.display="none";
document.getElementById("cart-container").style.display="none";
document.getElementById("order").style.display="none";
document.getElementById("payment-container").style.display="none";
 document.getElementById("showorder").style.display="block";
//let paymentDone=false;

let order=document.getElementById("showorder");
order.innerHTML="";


let total=0;
//  order.innerHTML+= "<h3 class='text-center font-xxl'> Your order</h3>"
//     cartInfo.forEach((item)=>{
//          total=total+item.qty*item.price;
//          let itemPrice=item.qty*item.price
//         order.innerHTML+=
//        `<div class="flex">
//         <h2>${item.name}:</h2>
//         <h2 class="align-left"> ${item.price}* ${item.qty} :${itemPrice}<h2>
//         </div>
        
//         `
//     })
//      order.innerHTML+=`
//        <h3 class="text-center font-xl">Total Amount  is:${total}</h3>
//         <button class="bg-blue-500 text-white  w-full p-2 rounded-xl" onclick="proceedtoBuy()">Proceed to buy</button> `

//         document.getElementById("container").appendChild(order);

order.innerHTML += `
  <h3 class="text-center text-xl font-bold mb-3">Your Order</h3>
`;

cartInfo.forEach(item => {
  total += item.qty * item.price;
  let itemPrice = item.qty * item.price;

  order.innerHTML += `
    <div class="flex justify-between items-center mb-2">
      <span class="font-medium">${item.name}</span>
      <span class="text-right">
        ₹${item.price} × ${item.qty} = <b>₹${itemPrice}</b>
      </span>
    </div>
  `;
});

order.innerHTML += `
  <hr class="my-3">
  <div class="flex justify-between font-bold text-lg mb-4">
    <span>Total</span>
    <span>₹${total}</span>
  </div>
  <button
  
     class="bg-blue-500 text-white w-full px-6 mx-2 my-2 py-2 rounded-xl mt-24 mx-auto block"
    onclick="proceedtoBuy()"
  >
    Proceed to Buy
  </button>
`;

    
}


  // class="bg-blue-500 text-white w-full  p-2 rounded-xl"
function proceedtoBuy(){
//document.getElementById("payment-container").classList.remove("hidden");
document.getElementById("showorder").style.display="none";
document.getElementById("payment-container").style.display="block";
}
function logout(){
    sessionStorage.removeItem("user");
    document.location.href="login.html"
}