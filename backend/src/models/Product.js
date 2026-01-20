const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String },
    sku: { type: String },
    quantity: { type: Number, default: 0 },
    costPrice: { type: Number, default: 0 },
    sellPrice: { type: Number, default: 0 },
    lowStockLimit: { type: Number, default: 0 },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
