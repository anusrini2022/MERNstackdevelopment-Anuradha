const paymentRadios = document.querySelectorAll('input[name="payment"]');
const cardForm = document.getElementById("card-form");
const upiForm = document.getElementById("upi-form");

paymentRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    cardForm.style.display = radio.value === "card" ? "block" : "none";
    upiForm.style.display = radio.value === "upi" ? "block" : "none";
  });
});
function payNow() {
  const method = document.querySelector('input[name="payment"]:checked').value;
  const msg = document.getElementById("payment-msg");

  if (method === "card") {
    const card = document.getElementById("cardNumber").value;
    if (card.length < 12) {
      alert("Enter valid card number");
      return;
    }
  }

  if (method === "upi") {
    const upi = document.getElementById("upiId").value;
    if (!upi.includes("@")) {
      alert("Enter valid UPI ID");
      return;
    }
  }

  msg.textContent = "✅ Payment Successful!";
  msg.style.color = "green";


  // clear cart / redirect
  // clearCart();
  setTimeout(() => {

  msg.textContent =  "Order Placed Successfully!";
 }, 2000);
document.getElementById("payment-container").style.display="none";
  const order = document.getElementById("showorder");
  

  // Optional: fake processing delay
  
  setTimeout(() => {
    order.innerHTML = `
      <div class="bg-green-100 border border-green-500 p-4 rounded-lg text-center">
        <h2 class="text-xl font-bold text-green-700 mb-2">
          🎉 Order Placed Successfully!
        </h2>
        <p class="text-green-600">
          Thank you for your order. Your food will be delivered soon 🍽️
        </p>
      </div>
    `;

    // Optional: clear cart
    cartInfo = [];
order.style.display="block";

  }, 2000);
}

 

function openPayment() {
  document.getElementById("payment-container").classList.remove("hidden");
  document.getElementById("cart-container").style.display = "none";
}
