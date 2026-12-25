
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
