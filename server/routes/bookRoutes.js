const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { addBookValidation, validate } = require("../middleware/validationMiddleware");
const upload = require("../middleware/uploadMiddleware");

const { addBook, getAllBooks, getBookById, updateBook, deleteBook, searchBook, filterBook } = require("../controllers/bookController");

router.get("/",getAllBooks);
router.get("/search", searchBook);
router.get("/filter", filterBook);
router.get("/:id",getBookById);

router.post("/", protect, authorizeRoles("admin","super-admin"), upload.single("image"), addBookValidation, validate, addBook);
router.put("/:id", protect, authorizeRoles("admin","super-admin"), upload.single("image"), updateBook);
router.delete("/:id", protect, authorizeRoles("admin", "super-admin"), deleteBook);

module.exports = router;