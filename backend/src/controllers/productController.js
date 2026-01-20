const Product = require("../models/Product");

const listProducts = async (req, res) => {
  const products = await Product.find({ userId: req.user.id }).sort({ createdAt: -1 });
  return res.json(products);
};

const getProduct = async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, userId: req.user.id });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
};

const createProduct = async (req, res) => {
  const payload = {
    name: req.body.name,
    category: req.body.category,
    sku: req.body.sku,
    quantity: req.body.quantity,
    costPrice: req.body.costPrice,
    sellPrice: req.body.sellPrice,
    lowStockLimit: req.body.lowStockLimit,
    userId: req.user.id
  };

  if (!payload.name) {
    return res.status(400).json({ message: "Product name is required" });
  }

  const product = await Product.create(payload);
  return res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const updates = {
    name: req.body.name,
    category: req.body.category,
    sku: req.body.sku,
    quantity: req.body.quantity,
    costPrice: req.body.costPrice,
    sellPrice: req.body.sellPrice,
    lowStockLimit: req.body.lowStockLimit
  };

  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    updates,
    { new: true }
  );

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id
  });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.status(204).send();
};

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
