const promoData = [
  {
    id: 1,
    title: "Combo Gà Rán + Coca",
    desc: "Mua 6 miếng gà rán giòn cay kèm 1 lon Coca. Ưu đãi cực hời cho bữa trưa.",
    price: 99000,
    oldPrice: 129000,
    discount: "-23%",
    category: "combo",
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    title: "Combo Pizza + Coca",
    desc: "Pizza phô mai size lớn kèm nước ngọt. Món ngon cho nhóm bạn hoặc gia đình.",
    price: 375000,
    oldPrice: 450000,
    discount: "-17%",
    category: "pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    title: "Burger Bò Siêu Đầy",
    desc: "Burger bò phô mai dày thịt, sốt đặc biệt. Mua 2 tặng 1 khoai tây chiên.",
    price: 69000,
    oldPrice: 85000,
    discount: "-19%",
    category: "burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    title: "Trà Sữa Trân Châu",
    desc: "Ngọt vừa, béo nhẹ, topping trân châu dai ngon. Giảm giá cho đơn đặt online.",
    price: 25000,
    oldPrice: 32000,
    discount: "-22%",
    category: "drink",
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    title: "Khoai Tây + Sốt",
    desc: "Khoai tây chiên vàng giòn, thêm sốt miễn phí cho mọi đơn hàng từ 2 phần.",
    price: 19000,
    oldPrice: 25000,
    discount: "-24%",
    category: "combo",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 6,
    title: "Ưu đãi Giao Nhanh",
    desc: "Đơn trên 100k được giảm phí ship, áp dụng trong khung giờ 11h - 13h.",
    price: 0,
    oldPrice: 15000,
    discount: "FREE",
    category: "combo",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
  }
];

const grid = document.getElementById("promoGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter");
const cartCount = document.getElementById("cartCount");

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("fastfood_cart") || "[]");
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}
let currentFilter = "all";
let currentSearch = "";

function formatPrice(price){
  if(price === 0) return "Miễn phí";
  return price.toLocaleString("vi-VN") + "đ";
}

function renderPromos(){
  const filtered = promoData.filter(item => {
    const matchFilter = currentFilter === "all" || item.category === currentFilter;
    const text = (item.title + " " + item.desc).toLowerCase();
    const matchSearch = text.includes(currentSearch.toLowerCase());
    return matchFilter && matchSearch;
  });

  if(!filtered.length){
    grid.innerHTML = `<div class="promo-card" style="grid-column:1/-1;padding:24px;text-align:center;">
      Không tìm thấy khuyến mãi phù hợp.
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="promo-card">
      <div class="promo-img">
        <span class="discount">${item.discount}</span>
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="promo-body">
        <h4 class="promo-title">${item.title}</h4>
        <p class="promo-desc">${item.desc}</p>
        <div class="promo-meta">
          <div>
            <span class="price">${formatPrice(item.price)}</span>
            <span class="old-price">${formatPrice(item.oldPrice)}</span>
          </div>
          <button class="promo-btn" onclick="alert('Đã chọn: ${item.title}')">Chọn ngay</button>
        </div>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderPromos();
  });
});

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value.trim();
  renderPromos();
});

updateCartCount();
renderPromos();
// ===== CART COUNT (KHÔNG SỬA CODE CŨ) =====
(function(){
  const cartCount = document.getElementById("cartCount");
  if(!cartCount) return;

  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("fastfood_cart") || "[]");
    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  }

  updateCartCount();

  // tự cập nhật khi quay lại trang
  window.addEventListener("storage", updateCartCount);
})();