
const API_URL = null;

const fallbackMenu = [
  {
    id: 1,
    name: "Burger Bò Phô Mai",
    price: 45000,
    desc: "Bánh burger mềm, thịt bò đậm vị, phô mai béo ngậy.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Gà Rán Giòn Cay",
    price: 39000,
    desc: "Lớp vỏ giòn rụm, thịt gà mềm, cay nhẹ hấp dẫn.",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Khoai Tây Chiên",
    price: 25000,
    desc: "Khoai tây vàng giòn, ăn kèm sốt là hết sảy.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Pizza Phô Mai",
    price: 69000,
    desc: "Đế bánh mềm, phô mai kéo sợi, topping đầy đặn.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Mì Xào Hải Sản",
    price: 55000,
    desc: "Mì dai ngon, hải sản tươi, thơm nức mùi tiêu hành.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Trà Sữa Trân Châu",
    price: 29000,
    desc: "Ngọt vừa, béo nhẹ, trân châu dai ngon.",
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=900&q=80"
  }
];

let menuData = [];
let cart = JSON.parse(localStorage.getItem("fastfood_cart") || "[]");

const menuGrid = document.getElementById("menuGrid");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");

function formatPrice(price){
  return price.toLocaleString("vi-VN") + "đ";
}

function saveCart(){
  localStorage.setItem("fastfood_cart", JSON.stringify(cart));
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(id){
  const item = menuData.find(x => x.id === id);
  if(!item) return;

  const found = cart.find(x => x.id === id);
  if(found){
    found.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  alert(`Đã thêm "${item.name}" vào giỏ hàng!`);
}

function renderMenu(list){
  if(!list.length){
    menuGrid.innerHTML = `<div class="empty">Không tìm thấy món nào phù hợp.</div>`;
    return;
  }

  menuGrid.innerHTML = list.map(item => `
    <article class="item">
      <img src="${item.image}" alt="${item.name}">
      <div class="item-body">
        <h4 class="name">${item.name}</h4>
        <p class="desc">${item.desc}</p>
        <div class="price-row">
          <div class="price">${formatPrice(item.price)}</div>
          <button onclick="addToCart(${item.id})">Thêm vào giỏ</button>
        </div>
      </div>
    </article>
  `).join("");
}

async function fetchMenu(){
  loading.style.display = "block";
  menuGrid.style.display = "none";

  try {
    menuData = await new Promise(resolve => {
      setTimeout(() => resolve(fallbackMenu), 700);
    });

    renderMenu(menuData);
  } catch (err) {
    menuGrid.innerHTML = `<div class="empty">Không tải được dữ liệu menu.</div>`;
  } finally {
    loading.style.display = "none";
    menuGrid.style.display = "grid";
  }
}

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();
  const filtered = menuData.filter(item =>
    item.name.toLowerCase().includes(keyword) ||
    item.desc.toLowerCase().includes(keyword)
  );
  renderMenu(filtered);
});

window.addToCart = addToCart;

saveCart();
fetchMenu();