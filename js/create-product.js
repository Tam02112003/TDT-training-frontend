document.getElementById('create-product-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const productName = document.getElementById('productName').value;
    const productDescription = document.getElementById('productDescription').value;
    const productImageUrl = document.getElementById('productImageUrl').value;

    // Replace with the actual owner once you have user authentication
    const owner = 'current_user';

    fetch('/api/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: productName,
            description: productDescription,
            imgUrl: productImageUrl,
            owner: owner,
        }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            window.location.href = '/user/home';
        } else {
            alert('Error creating product: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while creating the product.');
    });
});