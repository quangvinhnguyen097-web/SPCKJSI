
// ========================================
// QUẢN LÝ GIỎ HÀNG AUTOGEAR
// ========================================

// Lấy giỏ hàng từ LocalStorage
function getCart() {
    try {
        return JSON.parse(localStorage.getItem('autogear_cart')) || [];
    } catch (error) {
        console.error('Lỗi đọc giỏ hàng:', error);
        return [];
    }
}

// Lưu giỏ hàng
function saveCart(cart) {
    localStorage.setItem('autogear_cart', JSON.stringify(cart));
}

// Định dạng tiền Việt Nam
function formatMoney(amount) {
    return Number(amount).toLocaleString('vi-VN') + '₫';
}

// Hiển thị giỏ hàng
function renderCart() {
    const tbody = document.querySelector('.cart-table tbody');

    // Không thực hiện nếu không phải trang giỏ hàng
    if (!tbody) return;

    const cart = getCart();

    tbody.innerHTML = '';

    if (cart.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">
                    Giỏ hàng trống
                </td>
            </tr>
        `;

        updateTotal(0);
        return;
    }

    let totalPrice = 0;

    cart.forEach((item, index) => {
        const price = Number(item.price) || 0;
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const lineTotal = price * quantity;

        // Hỗ trợ cả hai tên thuộc tính ảnh cũ và mới
        const image = item.image || item.img || '';

        totalPrice += lineTotal;

        const row = document.createElement('tr');

        row.innerHTML = `
            <td>
                <div class="cart-product">
                    <img src="${image}" alt="${item.name}">
                    <span>${item.name}</span>
                </div>
            </td>

            <td>${formatMoney(price)}</td>

            <td>
                <input
                    type="number"
                    min="1"
                    value="${quantity}"
                    data-index="${index}"
                    class="count-input"
                >
            </td>

            <td>${formatMoney(lineTotal)}</td>

            <td>
                <button
                    type="button"
                    data-index="${index}"
                    class="btn-remove"
                >
                    Xóa
                </button>
            </td>
        `;

        tbody.appendChild(row);
    });

    updateTotal(totalPrice);
}

// Cập nhật tạm tính và tổng cộng
function updateTotal(total) {
    const subtotal = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');

    if (subtotal) {
        subtotal.textContent = formatMoney(total);
    }

    if (totalElement) {
        totalElement.textContent = formatMoney(total);
    }
}

// ========================================
// SỬA SỐ LƯỢNG SẢN PHẨM
// ========================================

document.addEventListener('change', function(event) {
    if (!event.target.classList.contains('count-input')) return;

    const index = Number(event.target.dataset.index);
    const quantity = Math.max(1, parseInt(event.target.value) || 1);

    const cart = getCart();

    if (!cart[index]) return;

    cart[index].quantity = quantity;

    saveCart(cart);
    renderCart();
});

// ========================================
// XÓA SẢN PHẨM KHỎI GIỎ HÀNG
// ========================================

document.addEventListener('click', function(event) {
    if (!event.target.classList.contains('btn-remove')) return;

    const index = Number(event.target.dataset.index);

    const cart = getCart();

    if (!Number.isInteger(index) || !cart[index]) return;

    cart.splice(index, 1);

    saveCart(cart);
    renderCart();
});

// ========================================
// TỰ ĐỘNG HIỂN THỊ KHI MỞ TRANG
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    renderCart();
});
