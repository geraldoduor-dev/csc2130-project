
//the sale page
const user = document.getElementById("user");
user.textContent="benard grosers";

let cart = [];
function addToCart(product) {
  let existingProduct = cart.find(item => item.id === product.id);

  if (existingProduct){
    existingProduct.quantity++;
  }else{
    cart.push({
      ...product,
      quantity: 1
    });
  }
  displayCart();
}

//calculating total
function calculateTotal() {
  let total = 0;
  cart.forEach(product => {
    total += product.price * product.quantity;
  });
  return total;
}

//updating total
function updateTotal(){
  let total = calculateTotal();

  document.getElementById("subTotal").textContent = total;
  document.getElementById("total").textContent = total;
}

//contoling the quantity input
/*const quantityInput = document.getElementById("quantity");
quantityInput.addEventListener("input", () => {
    
  let quantity = number(this.value);
  if(quantity <1 || ! Number.isInteger(quantity)){
    return;
  }
});*/

//object to represent product

const products =[
  {id: 1, name: "milk 500ml", price: 65},
  {id: 2, name: "bread ", price: 65},
  {id: 3, name: "sugar", price: 50},
  {id: 4, name: "wheat flour", price: 100},
  {id: 5, name: "milk 500ml", price: 65},
  {id: 6, name: "sugar 1kg", price: 200},
  {id: 7, name: "art", price: 35},
  {id: 8, name: "paint", price: 650},
]

document.addEventListener("click", function(event){
   if(event.target.classList.contains("add-to-cart")){
    let id = Number(event.target.dataset.id);
    let selectProduct = products.find(item => item.id === id);

    if(selectProduct) {
      addToCart(selectProduct)
    }
   }
});

//function to display items in the cart
function displayCart(){
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  cart.forEach(product => {
    cartItems.innerHTML += `<div>
       <p>${product.name}</p>
         <button class="decrease-quantity" data-id="${product.id}">-</button>
       <span>${product.quantity}</span>
       <button class="increase-quantity" data-id="${product.id}">+</button>
         <span>
       KES ${product.price * product.quantity}</span>

        <button class="remove-product" data-id="${product.id}">
        Remove</buttom>
        </div>`;
  
  });
  updateTotal();
}

//handling quantity changes
document.getElementById("cart-items").addEventListener("change", function(event){
   
  if(event.target.classList.contains("quantity")) {
    let id = Number(event.target.dataset.id);
    let quantity = Number(event.target.value);
    if(!Number.isInteger(quantity) || quantity <1){
      quantity = 1;
    }

    let product = cart.find(item => item.id === id);
    if(product){
      product.quantity = quantity;
    }
    displayCart();
  }
});

document.getElementById("cart-items").addEventListener("click", function(event){
  
  if(event.target.classList.contains("remove-product")){
    let id= Number(event.target.dataset.id);
    cart = cart.filter(item => item.id !== id);
    displayCart();
  }
});

//implementing the increase and decrese buttons in the cart
document.getElementById("cart-items").addEventListener("click", function(event){
   let id= Number(event.target.dataset.id);

   if(event.target.classList.contains("increase-quantity")){
    let product = cart.find(item => item.id === id);
    if(product){
      product.quantity++;
    }
   }

   if(event.target.classList.contains("decrease-quantity")){
    let product = cart.find(item => item.id === id);
    if(product){
      product.quantity--;
      if(product.quantity <= 0){
        cart = cart.filter(item => item.id !== id);
      }
    }
   }
   displayCart();
});