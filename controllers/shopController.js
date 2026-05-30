const Shop = require("../models/Shop");
const Branch = require("../models/Branch");
const Product = require("../models/Product");

// Haversine distance formula (in km)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // distance in km
};

exports.getProfile = async (req, res) => {
  try {
    const shop = await Shop.findById(req.user.shopId);
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop profile not found." });
    }
    res.status(200).json({ success: true, data: shop });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const updatedShop = await Shop.findByIdAndUpdate(
      req.user.shopId,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    res.status(200).json({ success: true, data: updatedShop });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getBranches = async (req, res) => {
  try {
    const branches = await Branch.find({ shopId: req.user.shopId });
    res.status(200).json({ success: true, data: branches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createBranch = async (req, res) => {
  try {
    const { name, location } = req.body;
    const newBranch = new Branch({
      name,
      location,
      shopId: req.user.shopId,
    });
    const savedBranch = await newBranch.save();
    res.status(201).json({ success: true, data: savedBranch });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.searchNearMe = async (req, res) => {
  try {
    const lat = parseFloat(req.query.lat) || 33.6844;
    const lng = parseFloat(req.query.lng) || 73.0479;

    const allShops = await Shop.find({});
    
    // Map with distance
    const shopsWithDistance = allShops.map((shop) => {
      const distance = calculateDistance(lat, lng, shop.latitude || 33.6844, shop.longitude || 73.0479);
      return {
        ...shop.toObject(),
        distance: parseFloat(distance.toFixed(2)), // formatted in KM
      };
    });

    // Sort by nearest
    shopsWithDistance.sort((a, b) => a.distance - b.distance);

    res.status(200).json({ success: true, data: shopsWithDistance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.searchProducts = async (req, res) => {
  try {
    const query = req.query.q || "";
    const lat = parseFloat(req.query.lat) || 33.6844;
    const lng = parseFloat(req.query.lng) || 73.0479;

    if (!query) {
      return res.status(200).json({ success: true, data: [] });
    }

    // Find all matching products in stock
    const matchingProducts = await Product.find({
      name: { $regex: query, $options: "i" },
      stock: { $gt: 0 },
    }).populate("shopId");

    // Group by shop and map distances
    const shopMap = {};

    matchingProducts.forEach((prod) => {
      const shop = prod.shopId;
      if (!shop) return;

      const shopIdStr = shop._id.toString();
      const distance = calculateDistance(lat, lng, shop.latitude || 33.6844, shop.longitude || 73.0479);

      if (!shopMap[shopIdStr]) {
        shopMap[shopIdStr] = {
          shopId: shop._id,
          shopName: shop.name,
          address: shop.address,
          phone: shop.phone,
          distance: parseFloat(distance.toFixed(2)),
          products: [],
        };
      }

      shopMap[shopIdStr].products.push({
        productId: prod._id,
        name: prod.name,
        sku: prod.sku,
        price: prod.price,
        stock: prod.stock,
      });
    });

    // Convert to array and sort by nearest shop
    const results = Object.values(shopMap);
    results.sort((a, b) => a.distance - b.distance);

    res.status(200).json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
