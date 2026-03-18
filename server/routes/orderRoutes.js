const express = require("express");
const router = express.Router();

const { placeOrder, getUserOrders, getAllOrders, updateOrderStatus } = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/place-order", protect, placeOrder)
router.get("/my-orders", protect, getUserOrders);
router.get("/admin/orders", protect, authorizeRoles("admin", "super-admin"), getAllOrders);
router.patch("/:orderId/status", protect, authorizeRoles("admin", "super-admin"), updateOrderStatus);

module.exports = router;