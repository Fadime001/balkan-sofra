
// Balkan Sofra - Order Management System

let orders = JSON.parse(
    localStorage.getItem("balkanOrders") || "[]"
);

let cart = [];

function saveOrders() {
    localStorage.setItem(
        "balkanOrders",
        JSON.stringify(orders)
    );
}

function addToCart(item, quantity = 1) {
    quantity = Number(quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        return false;
    }

    const existingItem = cart.find(
        product => product.name === item.name
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...item,
            quantity: quantity
        });
    }

    return true;
}

function removeFromCart(index) {
    cart.splice(index, 1);
}

function calculateTotal() {
    return cart.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );
}

function createOrder(tableNumber) {
    tableNumber = Number(tableNumber);

    if (!Number.isInteger(tableNumber) || tableNumber < 1) {
        alert("Please select a table.");
        return null;
    }

    if (cart.length === 0) {
        alert("Please add at least one menu item.");
        return null;
    }

    const order = {
        id: crypto.randomUUID(),
        table: tableNumber,
        items: JSON.parse(JSON.stringify(cart)),
        total: calculateTotal(),
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    orders.push(order);
    saveOrders();

    cart = [];

    return order;
}

function updateOrderStatus(orderId, status) {
    const validStatuses = [
        "Pending",
        "Preparing",
        "Ready",
        "Served",
        "Cancelled"
    ];

    if (!validStatuses.includes(status)) {
        return false;
    }

    const order = orders.find(
        item => item.id === orderId
    );

    if (order) {
        order.status = status;
        saveOrders();
        return true;
    }

    return false;
}

function getOrders() {
    return orders;
}
// Populate menu selection
function populateOrderMenu() {
    const select = document.querySelector("#orders select");

    if (!select) return;

    select.innerHTML = menuItems.map(item => `
        <option value="${item.id}">
            ${item.name} - ${item.price} TL
        </option>
    `).join("");
}

document.addEventListener(
    "DOMContentLoaded",
    populateOrderMenu
);
// Display current order
function renderCart() {
    const cartList = document.getElementById("cart-list");
    const orderTotal = document.getElementById("order-total");

    if (cart.length === 0) {
        cartList.innerHTML = "<p>No items added yet.</p>";
        orderTotal.textContent = "0 TL";
        return;
    }

    cartList.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <span>
                ${item.name} × ${item.quantity}
            </span>
            <strong>
                ${item.price * item.quantity} TL
            </strong>
            <button type="button"
                onclick="removeCartItemUI(${index})">
                Remove
            </button>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    orderTotal.textContent = total + " TL";
}

function removeCartItemUI(index) {
    cart.splice(index, 1);
    renderCart();
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("add-order-item")
        .addEventListener("click", function () {

            const select = document.querySelector("#orders select");
            const quantity = Number(
                document.getElementById("order-quantity").value
            );

            const item = menuItems.find(
                item => item.id === select.value
            );

            if (!item || !Number.isInteger(quantity) || quantity < 1) {
                return;
            }

            addToCart(item, quantity);
            renderCart();
        });

    renderCart();
});
// Send order to kitchen
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("submit-order")
        .addEventListener("click", function () {

            const tableNumber = document.querySelector(
                "#orders input[type='number']"
            ).value;

            const order = createOrder(tableNumber);

            if (!order) return;

            renderCart();

            document.getElementById("order-message")
                .textContent = "Order sent to kitchen successfully!";

        });

});
// Display kitchen orders
function renderKitchenOrders() {
    const container = document.getElementById("kitchen-orders");

    if (!container) return;

    const kitchenOrders = getOrders().filter(
    order => order.status !== "Served" &&
             order.status !== "Cancelled"
);

    if (kitchenOrders.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    container.innerHTML = kitchenOrders.map(order => `
        <div style="background:#F5E8D3; padding:20px; margin-bottom:15px; border-radius:10px;">
            <h3>Table ${order.table}</h3>

            <p>Status: <strong>${order.status}</strong></p>

            <ul>
                ${order.items.map(item => `
                    <li>${item.name} × ${item.quantity}</li>
                `).join("")}
            </ul>

            <p><strong>Total: ${order.total} TL</strong></p>
            
<button onclick="updateOrderStatus('${order.id}', 'Preparing'); renderKitchenOrders();">
    Preparing
</button>

<button onclick="updateOrderStatus('${order.id}', 'Ready'); renderKitchenOrders();">
    Ready
</button>

<button onclick="updateOrderStatus('${order.id}', 'Served'); renderKitchenOrders(); renderReports();">
    Served
</button>

        </div>
    `).join("");
}

document.addEventListener("DOMContentLoaded", function () {
    renderKitchenOrders();

    document.getElementById("submit-order")
        .addEventListener("click", renderKitchenOrders);
});
// Display completed orders and revenue
function renderReports() {
    const completedOrders = getOrders().filter(
        order => order.status === "Served"
    );

    const totalRevenue = completedOrders.reduce(
        (sum, order) => sum + Number(order.total), 0
    );

    document.getElementById("completed-count")
        .textContent = completedOrders.length;

    document.getElementById("total-revenue")
        .textContent = totalRevenue + " TL";

    const container = document.getElementById("completed-orders");

    if (completedOrders.length === 0) {
        container.innerHTML = "<p>No completed orders yet.</p>";
        return;
    }

    container.innerHTML = completedOrders.map(order => `
        <div style="background:#F5E8D3; padding:20px; margin-bottom:15px; border-radius:10px;">
            <h3>Table ${order.table}</h3>
            <p>Status: <strong>Served</strong></p>
            <ul>
                ${order.items.map(item => `
                    <li>${item.name} × ${item.quantity}</li>
                `).join("")}
            </ul>
            <p><strong>Total: ${order.total} TL</strong></p>
        </div>
    `).join("");
}

document.addEventListener("DOMContentLoaded", renderReports);
