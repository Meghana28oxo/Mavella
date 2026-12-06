
// MAVELLA - ORDER CONFIRMATION

const order = JSON.parse(localStorage.getItem("mavellaOrder"));

if (order) {
    document.querySelector("#order-number").textContent = order.orderNumber;
    document.querySelector("#order-customer").textContent = order.name;
    document.querySelector("#order-payment").textContent = order.payment;
    document.querySelector("#order-total").textContent = "₹" + order.total;
} else {
    document.querySelector("#order-number").textContent = "Not available";
    document.querySelector("#order-customer").textContent = "Not available";
    document.querySelector("#order-payment").textContent = "Not available";
    document.querySelector("#order-total").textContent = "Not available";
}
