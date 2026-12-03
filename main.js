
let totalPrice = 0;

async function fetchProduct() {
    const response = await fetch('https://fakestoreapi.com/products?limit=10');
    const products = await response.json();

    renderProducts(products);
}

function renderProducts(products) {
    const ProductList = document.getElementById('product-list');

    ProductList.innerHTML = '';

    products.forEach(product => {
        const productDiv = document.createElement('div');

        productDiv.className = 'product';

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.price})">
                Sotib olish
            </button>
        `;

        ProductList.appendChild(productDiv);
    });
}

function addToCart(price) {
    totalPrice += price;

    document.getElementById('total-price').textContent =
        totalPrice.toFixed(2);
}

fetchProduct();
