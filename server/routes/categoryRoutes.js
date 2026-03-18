const express = require("express");
const router = express.Router();

const  { createCategory, getAllCategories, updateCategory, deleteCategory } = require("../controllers/categoryController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/", getAllCategories);

router.post("/", protect, authorizeRoles("admin", "super-admin"), createCategory);
router.put("/:id", protect, authorizeRoles("admin", "super-admin"), updateCategory);
router.delete("/:id", protect, authorizeRoles("admin", "super-admin"), deleteCategory);

module.exports = router;