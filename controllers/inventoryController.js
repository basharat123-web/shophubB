const Product = require("../models/Product");
const Category = require("../models/Category");
const Brand = require("../models/Brand");

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ shopId: req.user.shopId })
      .populate("categoryId", "name")
      .populate("brandId", "name");
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProductBySKU = async (req, res) => {
  try {
    const product = await Product.findOne({ sku: req.params.sku, shopId: req.user.shopId });
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.addProduct = async (req, res) => {
  try {
    const { name, sku, barcode, price, cost, stock, minLimit, categoryName, brandName } = req.body;

    // Dynamically retrieve or create Category and Brand
    let category = await Category.findOne({ name: categoryName, shopId: req.user.shopId });
    if (!category) {
      category = await new Category({ name: categoryName, shopId: req.user.shopId }).save();
    }

    let brand = await Brand.findOne({ name: brandName, shopId: req.user.shopId });
    if (!brand) {
      brand = await new Brand({ name: brandName, shopId: req.user.shopId }).save();
    }

    // Auto generate Barcode if missing
    const finalBarcode = barcode || Math.random().toString().substring(2, 12);
    // Auto generate SKU if missing
    const finalSku = sku || `${name.substring(0, 3).toUpperCase()}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    const newProduct = new Product({
      name,
      sku: finalSku,
      barcode: finalBarcode,
      price,
      cost,
      stock,
      minLimit,
      categoryId: category._id,
      brandId: brand._id,
      shopId: req.user.shopId,
    });

    const savedProduct = await newProduct.save();
    res.status(201).json({ success: true, data: savedProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate(
      { _id: req.params.id, shopId: req.user.shopId },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findOneAndDelete({ _id: req.params.id, shopId: req.user.shopId });
    res.status(200).json({ success: true, message: "Product deleted successfully." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
