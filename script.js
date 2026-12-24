
const products = [
    {
        name: "Белая футболка",
        category: "Футболки",
        price: 6490,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        name: "Красная футболка",
        category: "Футболки",
        price: "7290",
        image: "https://avatars.mds.yandex.net/get-mpic/11486996/2a00000197a580286ff61ce0b032093419b5/orig"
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
        name: "Темно-синие худи",
        category: "Худи",
        price: "14990",
        image: "https://avatars.mds.yandex.net/i?id=9fac9e7118ad4d1056cc95212fd4c098_l-10638774-images-thumbs&n=13"
    },
    {
        name: "Повседневные брюки",
        category: "Брюки",
        price: 10990,
        image: "https://avatars.mds.yandex.net/i?id=3178a3736e70898101a29242cd34f6a0_l-5910043-images-thumbs&n=13"
    },
    {
        name: "Свободные штаны",
        category: "Брюки",
        price: "13490",
        image: "https://avatars.mds.yandex.net/i?id=8c8292332a2ad673dd8bac9daa55da5c_l-4055448-images-thumbs&n=13"
    },
    {
        name: "Серое худи",
        category: "Худи",
        price: 16990,
        image: "https://avatars.mds.yandex.net/i?id=6811cdf5ff6b28e101166e0a8ed7f098_l-5235884-images-thumbs&n=13"
    },
    {
        name: "Чёрные брюки",
        category: "Брюки",
        price: 11990,
        image: "https://avatars.mds.yandex.net/i?id=46a9ac5c713636899383fc0a4a56fd6e1f2ad4a1-9858395-images-thumbs&n=13"
    },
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
