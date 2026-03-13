const express = require("express");
const router = express.Router();

const { placeOrder, getUserOrders, getAllOrders, updateOrderStatus } = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

router.post("/place-order", protect, placeOrder)
router.get("/my-orders", protect, getUserOrders);
router.get("/admin/orders", protect, authorizeAdmin, getAllOrders);
router.patch("/:orderId/status", protect, authorizeAdmin, updateOrderStatus);

module.exports = router;