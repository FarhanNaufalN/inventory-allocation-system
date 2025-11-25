require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({ status: "API is running" });
});

app.use("/api/products", require("./routes/product.route"));
app.use("/api/stocks", require("./routes/stock.route"));
app.use("/api/purchase/request", require("./routes/purchaseRequest.route"));
app.use("/api/webhook", require("./routes/webhook.route"));
app.use("/api/warehouses", require("./routes/warehouse.route"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Backend running on port", PORT));
