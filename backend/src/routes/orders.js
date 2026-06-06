const express = require("express");
const router  = express.Router();
const { createOrder, getOrders, getOrder, updateStatus } = require("../controllers/orders");
const { protect } = require("../middleware/auth");

router.post("/", createOrder);                        // Public
router.get("/",  protect, getOrders);                 // Admin
router.get("/:id", protect, getOrder);                // Admin
router.patch("/:id/status", protect, updateStatus);   // Admin

module.exports = router;
