const express = require("express");
const router = express.Router();

const {registerUser, loginUser, getCurrentUser, updateProfile, verifyCurrentPassword, updatePassword} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const { registerValidation, validate } = require("../middleware/validationMiddleware");

router.post("/register",registerValidation,validate,registerUser);
router.post("/login",loginUser);
router.get("/current-user",protect, getCurrentUser);
router.put("/profile", protect, updateProfile);
router.post("/verify-password", protect, verifyCurrentPassword);
router.put("/update-password", protect, updatePassword);

module.exports = router;
