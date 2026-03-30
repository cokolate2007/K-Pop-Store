let semuaProduk = [];

fetch('products.json?v=' + new Date().getTime())
.then(res => res.json())
.then(data => {
    semuaProduk = data;
    tampilkanProduk(data);
});

function tampilkanProduk(data) {
    const container = document.getElementById('product-list');
    container.innerHTML = "";

    data.forEach(p => {
        container.innerHTML += `
            <div class="card">
                
                ${p.label ? `<span class="label">${p.label}</span>` : ''}

                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p>${p.category}</p>
                <p>${p.group}</p>
                <p class="price">Rp ${p.price}</p>

                <button onclick='addToWishlist(${JSON.stringify(p)})'>
                    ❤️ Wishlist
                </button>

                <button onclick='addToOrder(${JSON.stringify(p)})'>
                    🛒 Order
                </button>
            </div>
        `;
    });
}

function filterProduk(label) {
    if (label === 'all') {
        tampilkanProduk(semuaProduk);
    } else {
        const hasil = semuaProduk.filter(p => p.label === label);
        tampilkanProduk(hasil);
    }
}

function filterGroup(group) {
    const hasil = semuaProduk.filter(p => p.group === group);
    tampilkanProduk(hasil);
}

function toggleOrder() {
    const info = document.getElementById('order-info');

    if (info.style.display === 'block') {
        info.style.display = 'none';
    } else {
        info.style.display = 'block';
    }
}

function addToWishlist(product) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    wishlist.push(product);

    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    alert("Ditambahkan ke Wishlist!");
}

function showWishlist() {
    const data = JSON.parse(localStorage.getItem('wishlist')) || [];
    const container = document.getElementById('product-list');

    container.innerHTML = "<h2>Wishlist</h2>";

    data.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p class="price">Rp ${p.price}</p>
            </div>
        `;
    });
}

function addToOrder(product) {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];

    orders.push(product);

    localStorage.setItem('orders', JSON.stringify(orders));

    alert("Produk masuk Pesanan!");
}

function showOrders() {
    const data = JSON.parse(localStorage.getItem('orders')) || [];
    const container = document.getElementById('product-list');

    container.innerHTML = "<h2>Pesanan Saya</h2>";

    data.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p class="price">Rp ${p.price}</p>
            </div>
        `;
    });
}

function showToko(e) {
    e.preventDefault();
    tampilkanProduk(semuaProduk);
}

function showNewArrival(e) {
    e.preventDefault();

    const hasil = semuaProduk.filter(p => 
        p.label && p.label.toLowerCase() === "new arrival"
    );

    tampilkanProduk(hasil);
}

function showPromo(e) {
    e.preventDefault();

    const hasil = semuaProduk.filter(p => 
        p.label && p.label.toLowerCase() === "promo"
    );

    tampilkanProduk(hasil);
}

function showBestSeller(e) {
    e.preventDefault();

    const hasil = semuaProduk.filter(p => 
        p.label && p.label.toLowerCase() === "best seller"
    );

    tampilkanProduk(hasil);
}