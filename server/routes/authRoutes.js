const express = require("express");
const router = express.Router();

const {registerUser, loginUser, getCurrentUser} = require("../controllers/authController");
const {createAdmin} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const { registerValidation, validate } = require("../middleware/validationMiddleware");

router.post("/register",registerValidation,validate,registerUser);
router.post("/login",loginUser);
router.post("/create-admin",createAdmin);
router.get("/current-user",protect, getCurrentUser);


module.exports = router;
