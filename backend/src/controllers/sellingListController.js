const Product = require("../models/Product");
const SellingList = require("../models/SellingList");

const calculateTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

const listSellingLists = async (req, res) => {
  const lists = await SellingList.find({ userId: req.user.id }).sort({ createdAt: -1 });
  return res.json(lists);
};

const getSellingList = async (req, res) => {
  const list = await SellingList.findOne({ _id: req.params.id, userId: req.user.id });

  if (!list) {
    return res.status(404).json({ message: "Selling list not found" });
  }

  return res.json(list);
};

const createSellingList = async (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Items are required" });
  }

  const totalPrice = calculateTotal(items);

  const list = await SellingList.create({
    items,
    totalPrice,
    userId: req.user.id,
    status: "pending"
  });

  return res.status(201).json(list);
};

const markAsSold = async (req, res) => {
  const list = await SellingList.findOne({ _id: req.params.id, userId: req.user.id });

  if (!list) {
    return res.status(404).json({ message: "Selling list not found" });
  }

  if (list.status === "sold") {
    return res.status(409).json({ message: "Selling list already sold" });
  }

  const productIds = list.items.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: productIds }, userId: req.user.id });

  const productMap = new Map(products.map((product) => [product.id, product]));

  for (const item of list.items) {
    const product = productMap.get(item.productId.toString());

    if (!product) {
      return res.status(404).json({ message: `Product missing: ${item.name}` });
    }

    if (product.quantity < item.quantity) {
      return res.status(400).json({
        message: `Insufficient stock for ${product.name}`
      });
    }
  }

  for (const item of list.items) {
    const product = productMap.get(item.productId.toString());
    product.quantity -= item.quantity;
    await product.save();
  }

  list.status = "sold";
  await list.save();

  return res.json(list);
};

module.exports = {
  listSellingLists,
  getSellingList,
  createSellingList,
  markAsSold
};
