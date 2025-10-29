
const apiUrl = 'http://localhost:8080/api/products';
document.addEventListener('DOMContentLoaded', function () {
    const productList = document.getElementById('product-list');
    const searchInput = document.querySelector('input[type="search"]');
    let allProducts = [];
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // Ensure data is an array
            if (!Array.isArray(data)) {
                if (data.data && Array.isArray(data.data)) {
                    // Handle common API response format: { data: [...] }
                    allProducts = data.data;
                } else {
                    throw new Error('API response is not in the expected format. Expected an array of products.');
                }
            } else {
                allProducts = data;
            }
            renderProducts(allProducts);
        })
        .catch(error => {
            console.error('Error fetching products:', error);
            productList.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-danger">
                        Failed to load products: ${error.message}
                        <br>
                        <small>Please ensure the backend server is running at ${apiUrl}</small>
                    </div>
                </div>`;
        });

    function renderProducts(products) {
        if (!Array.isArray(products)) {
            console.error('renderProducts received invalid data:', products);
            return;
        }
        productList.innerHTML = '';
        products.forEach(product => {
            const productCard = `
                <div class="col-md-4 mb-4">
                    <div class="card">
                        <img src="${product.imgUrl}" class="card-img-top" alt="${product.name}">
                        <div class="card-body">
                            <h5 class="card-title">${product.name}</h5>
                            <p class="card-text">${product.description}</p>
                            <p class="card-text"><small class="text-muted">Owner: ${product.owner}</small></p>
                        </div>
                    </div>
                </div>
            `;
            productList.innerHTML += productCard;
        });
    }

    searchInput.addEventListener('input', function (e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = allProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
    });
});