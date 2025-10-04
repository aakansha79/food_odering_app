let cart = [];
let total = 0;

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  displayCart();
}

function displayCart() {
  let cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  cart.forEach((product, index) => {
    cartItems.innerHTML += `<li>${product.item} - ₹${product.price} 
      <button onclick="removeItem(${index})">Remove</button></li>`;
  });
  document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  displayCart();
}

function checkout() {
  if(cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Order placed successfully! Total: ₹" + total);
    cart = [];
    total = 0;
    displayCart();
  }
}