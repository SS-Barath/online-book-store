const express = require("express");
const router = express.Router();

const { createAdmin, getDashboardStatus, resetPassword } = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { getAllUsers, deleteUser } = require("../controllers/authController");
const verifyResetToken = require("../middleware/verifyResetToken");

router.post("/create-admin", protect, authorizeRoles("super-admin"), createAdmin);
router.get("/dashboard", protect, authorizeRoles("admin", "super-admin"), getDashboardStatus);

router.get("/users",protect,authorizeRoles("admin","super-admin"), getAllUsers);
router.delete("/users/:id",protect,authorizeRoles("admin","super-admin"), deleteUser);

router.post("/reset-password/:token", verifyResetToken, resetPassword);

module.exports = router;