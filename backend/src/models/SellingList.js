const mongoose = require("mongoose");

const sellingListItemSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true }
  },
  { _id: false }
);

const sellingListSchema = new mongoose.Schema(
  {
    items: { type: [sellingListItemSchema], default: [] },
    totalPrice: { type: Number, default: 0 },
    status: { type: String, enum: ["pending", "sold"], default: "pending" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("SellingList", sellingListSchema);
