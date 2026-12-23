
const products = [
    {
        name: "Белая футболка",
        category: "Футболки",
        price: 6490,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        name: "Чёрная футболка",
        category: "Футболки",
        price: 7490,
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
    },
    {
        name: "Стильное худи",
        category: "Худи",
        price: 13490,
        image:  "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600"
    },
    {
        name: "Повседневные брюки",
        category: "Брюки",
        price: 10990,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600"
    },
    {
        name: "Серое худи",
        category: "Худи",
        price: 16990,
        image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600"
    },
    {
        name: "Чёрные брюки",
        category: "Брюки",
        price: 11990,
        image: "https://images.unsplash.com/photo-1506629905607-d9d8e5d3e5f0?w=600"
    }
];

let cart = [];

function renderProducts(items) {
    const container = document.getElementById("products");

    container.innerHTML = items.map((product) => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price.toLocaleString("ru-RU")} ₸</p>
            <button onclick="addToCart('${product.name}')">
                В корзину
            </button>
        </div>
    `).join("");
}

function addToCart(name) {
    const product = products.find(p => p.name === name);
    cart.push(product);
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;

    document.getElementById("cart-items").innerHTML =
        cart.map((item, index) => `
            <div class="cart-item">
                <span>${item.name} — ${item.price.toLocaleString("ru-RU")} ₸</span>
                <button onclick="removeFromCart(${index})">❌</button>
            </div>
        `).join("");

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    document.getElementById("total").textContent =
        total.toLocaleString("ru-RU");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function filterProducts(category) {
    if (category === "Все") {
        renderProducts(products);
    } else {
        renderProducts(
            products.filter(p => p.category === category)
        );
    }
}

function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function checkout() {
    if (cart.length === 0) {
        alert("Твоя корзина пока пустая!");
        return;
    }

    alert("Это демонстрационный магазин. Настоящее оформление заказа пока не подключено.");
}

document.getElementById("search").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    renderProducts(filtered);
});

renderProducts(products);
