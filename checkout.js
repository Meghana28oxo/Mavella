
// MAVella - CHECKOUT CART

let cartItems = JSON.parse(localStorage.getItem("mavellaCart")) || [];

const checkoutProducts = document.querySelector("#checkout-products");
const checkoutTotal = document.querySelector("#checkout-total");
const checkoutShipping = document.querySelector("#checkout-shipping");
const checkoutTax = document.querySelector("#checkout-tax");

// Display products and calculate totals
function displayCheckout() {

    let subtotal = 0;

    if (cartItems.length === 0) {
        checkoutProducts.innerHTML = "<p>Your shopping bag is empty!</p>";
        checkoutTotal.textContent = "₹0";
        checkoutShipping.textContent = "₹0";
        checkoutTax.textContent = "₹0";
        return;
    }

    checkoutProducts.innerHTML = "";

    cartItems.forEach(function(item, index) {

        subtotal += item.price * item.quantity;

        let productImage = "images/Love Note Crop Tee.png";

        checkoutProducts.innerHTML += `
            <div class="checkout-product">

                <img src="${productImage}" alt="${item.name}">

                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <button class="checkout-remove" data-index="${index}">
                        Remove
                    </button>
                </div>

            </div>
        `;
    });

    checkoutShipping.textContent = "Calculated at checkout";
    checkoutTax.textContent = "₹0";
    checkoutTotal.textContent = "₹" + subtotal;
}

// Remove product from checkout
checkoutProducts.addEventListener("click", function(event) {

    if (event.target.classList.contains("checkout-remove")) {

        const index = Number(event.target.dataset.index);

        cartItems.splice(index, 1);

        localStorage.setItem("mavellaCart", JSON.stringify(cartItems));

        displayCheckout();
    }
});

// Load cart when checkout opens
displayCheckout();

// MAVella - CHECKOUT FORM VALIDATION

const checkoutForm = document.querySelector("#checkout-form");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.querySelector("#customer-email").value.trim();
    const name = document.querySelector("#customer-name").value.trim();
    const phone = document.querySelector("#customer-phone").value.trim();
    const address = document.querySelector("#customer-address").value.trim();
    const city = document.querySelector("#customer-city").value.trim();
    const pincode = document.querySelector("#customer-pincode").value.trim();
    const payment = document.querySelector("#payment-method").value;

    if (cartItems.length === 0) {
        alert("Your shopping bag is empty!");
        return;
    }

    if (!email || !name || !phone || !address || !city || !pincode || !payment) {
        alert("Please fill in all checkout details!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    if (!/^\d{6}$/.test(pincode)) {
        alert("Please enter a valid 6-digit PIN code!");
        return;
    }

    // Calculate order total
const total = cartItems.reduce(function(sum, item) {
    return sum + (item.price * item.quantity);
}, 0);

// Create order details
const order = {
    orderNumber: "MAV" + Date.now(),
    name: name,
    email: email,
    phone: phone,
    address: address,
    city: city,
    pincode: pincode,
    payment: payment === "cod" ? "Cash on Delivery" : "Online Payment",
    total: total,
    items: cartItems
};

// Save order details
localStorage.setItem("mavellaOrder", JSON.stringify(order));

// Clear shopping cart
localStorage.removeItem("mavellaCart");

// Redirect to confirmation page
window.location.href = "order-confirmation.html";
});
