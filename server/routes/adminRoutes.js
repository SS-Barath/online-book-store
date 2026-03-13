const express = require("express");
const router = express.Router();

const { createAdmin, getDashboardStatus } = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

router.post("/create-admin", createAdmin);
router.get("/dashboard", protect, authorizeAdmin, getDashboardStatus);

module.exports = router;