const express = require("express");
const router = express.Router();

const { addToCart, getUserCart, updateCartItem, removeCartItem } = require("../controllers/cartController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, addToCart);
router.get("/", protect, getUserCart);
router.put("/:cartId", protect, updateCartItem);
router.delete("/:cartId", protect, removeCartItem);

module.exports = router;
