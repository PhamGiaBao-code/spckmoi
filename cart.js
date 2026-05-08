const cartList = document.getElementById("cartList");
const cartTotalEl = document.getElementById("cartTotal");
const ordersList = document.getElementById("ordersList");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = JSON.parse(localStorage.getItem("fastfood_cart") || "[]");

function formatPrice(price) {
  return price.toLocaleString("vi-VN") + "đ";
}

function calcTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCart() {
  if (!cart.length) {
    cartList.innerHTML = "<p>Giỏ hàng đang trống.</p>";
    cartTotalEl.textContent = "0đ";
    return;
  }

  cartList.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-row">
        <div>
          <strong>${item.name}</strong><br>
          <span>${formatPrice(item.price)} x ${item.qty}</span>
        </div>
        <div class="qty">${formatPrice(item.price * item.qty)}</div>
      </div>
    </div>
  `).join("");

  cartTotalEl.textContent = formatPrice(calcTotal(cart));
}

async function loadOrders() {
  try {
    const res = await fetch("/orders");
    const orders = await res.json();

    if (!orders.length) {
      ordersList.innerHTML = "<p>Chưa có đơn nào.</p>";
      return;
    }

    ordersList.innerHTML = orders.map(order => `
      <div class="order-item">
        <strong>Đơn #${order.id}</strong><br>
        <small>${new Date(order.createdAt).toLocaleString("vi-VN")}</small>
        <div style="margin-top:10px">
          ${order.items.map(item => `<div>• ${item.name} x ${item.qty}</div>`).join("")}
        </div>
        <div style="margin-top:10px;font-weight:700;color:#b10e12">
          Tổng: ${formatPrice(order.total)}
        </div>
      </div>
    `).join("");
  } catch (err) {
    ordersList.innerHTML = "<p>Không tải được danh sách đơn hàng.</p>";
  }
}

checkoutBtn.addEventListener("click", async () => {
  if (!cart.length) {
    alert("Giỏ hàng trống!");
    return;
  }

  try {
    const total = calcTotal(cart);

    const res = await fetch("/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: cart,
        total
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Không thể đặt hàng");
      return;
    }

    alert("Đặt hàng thành công!");
    cart = [];
    localStorage.setItem("fastfood_cart", JSON.stringify(cart));
    renderCart();
    loadOrders();
  } catch (err) {
    alert("Không kết nối được server!");
  }
});

renderCart();
loadOrders();