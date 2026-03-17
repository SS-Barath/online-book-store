const express = require("express");
const router = express.Router();

const {registerUser, loginUser, getCurrentUser, updateProfile} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const { registerValidation, validate } = require("../middleware/validationMiddleware");

router.post("/register",registerValidation,validate,registerUser);
router.post("/login",loginUser);
router.get("/current-user",protect, getCurrentUser);
router.put("/profile", protect, updateProfile);

module.exports = router;
