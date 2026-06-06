const Product    = require("../models/Product");
const { cloudinary } = require("../config/cloudinary");

// GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const { category, featured, search, page = 1, limit = 12 } = req.query;
    const query = {};

    if (category && category !== "all") query.category = category;
    if (featured === "true") query.featured = true;
    if (search) query.$text = { $search: search };

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      data: products,
      pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/products/:slug
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/products  [admin]
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, originalPrice, category, inStock, featured, tags } = req.body;
    const images = req.files?.map((f) => f.path) || [];

    const product = await Product.create({
      name, description, price, originalPrice, category,
      inStock: inStock === "true" || inStock === true,
      featured: featured === "true" || featured === true,
      tags: tags ? JSON.parse(tags) : [],
      images,
    });

    res.status(201).json({ success: true, data: product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// PUT /api/products/:id  [admin]
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, originalPrice, category, inStock, featured, tags, removeImages } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    // Handle image removal
    if (removeImages) {
      const toRemove = JSON.parse(removeImages);
      for (const url of toRemove) {
        const publicId = url.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(`khalsa-cloth/${publicId}`);
      }
      product.images = product.images.filter((img) => !toRemove.includes(img));
    }

    // Add new images
    if (req.files?.length) {
      product.images.push(...req.files.map((f) => f.path));
    }

    Object.assign(product, {
      name: name || product.name,
      description: description || product.description,
      price: price ? Number(price) : product.price,
      originalPrice: originalPrice ? Number(originalPrice) : product.originalPrice,
      category: category || product.category,
      inStock: inStock !== undefined ? (inStock === "true" || inStock === true) : product.inStock,
      featured: featured !== undefined ? (featured === "true" || featured === true) : product.featured,
      tags: tags ? JSON.parse(tags) : product.tags,
    });

    await product.save();
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/products/:id  [admin]
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    // Remove images from Cloudinary
    for (const url of product.images) {
      const publicId = "khalsa-cloth/" + url.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(publicId).catch(() => {});
    }

    await product.deleteOne();
    res.json({ success: true, data: null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
