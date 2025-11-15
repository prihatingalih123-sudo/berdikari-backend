import Product from "../models/Product.js";

export const addProduct = async (req, res) => {
  try {
    const { name, price, description, stock } = req.body;
    const image = req.file ? `/uploads/produk/${req.file.filename}` : "";
    const product = await Product.create({ name, price, description, stock, image });

    // Real-time emit ke user
    if (global.io) global.io.emit("newProduct", product);

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const getProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
};
