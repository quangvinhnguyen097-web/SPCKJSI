
// Lấy giỏ hàng từ localStorage
function getProductCart() {
    return JSON.parse(localStorage.getItem('autogear_cart')) || [];
}

// Lưu giỏ hàng
function saveProductCart(cart) {
    localStorage.setItem('autogear_cart', JSON.stringify(cart));
}

// Thêm sản phẩm vào giỏ hàng
function addProductToCart(product) {
    const cart = getProductCart();

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity = Number(existingProduct.quantity || 1) + 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    saveProductCart(cart);
}

// Gắn sự kiện cho nút thêm vào giỏ hàng
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', function () {
            const card = this.closest('.product-card');

            if (!card) {
                console.error('Không tìm thấy .product-card');
                return;
            }

            const product = {
                id: String(card.dataset.id),
                name: card.dataset.name,
                price: Number(card.dataset.price),
                img: card.dataset.img,
                quantity: 1
            };

            addProductToCart(product);

            alert(`${product.name} đã được thêm vào giỏ hàng!`);
        });
    });
});
