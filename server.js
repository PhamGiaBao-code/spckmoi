const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());
app.use(express.static(__dirname));

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ orders: [] }, null, 2), "utf8");
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

app.get("/orders", (req, res) => {
  const data = readData();
  res.json(data.orders || []);
});

app.post("/orders", (req, res) => {
  const { items, total } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Giỏ hàng trống" });
  }

  const data = readData();

  const newOrder = {
    id: Date.now(),
    createdAt: new Date().toISOString(),
    items,
    total
  };

  data.orders = data.orders || [];
  data.orders.unshift(newOrder);
  writeData(data);

  res.json({ message: "Đã lưu đơn hàng", order: newOrder });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});