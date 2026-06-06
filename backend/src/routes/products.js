const express = require("express");
const router  = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require("../controllers/products");
const { protect } = require("../middleware/auth");
const { upload }  = require("../config/cloudinary");

router.get("/",    getProducts);
router.get("/:slug", getProduct);

// Admin routes
router.post("/",      protect, upload.array("images", 6), createProduct);
router.put("/:id",   protect, upload.array("images", 6), updateProduct);
router.delete("/:id", protect, deleteProduct);

module.exports = router;
