const express = require("express");
const router = express.Router();

const { createAdmin, getDashboardStatus } = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");
const { getAllUsers, deleteUser } = require("../controllers/authController");

router.post("/create-admin", createAdmin);
router.get("/dashboard", protect, authorizeAdmin, getDashboardStatus);

router.get("/users",protect,authorizeAdmin, getAllUsers);
router.delete("/users/:id",protect,authorizeAdmin,deleteUser);

module.exports = router;