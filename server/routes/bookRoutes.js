const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");
const { addBookValidation, validate } = require("../middleware/validationMiddleware");
const upload = require("../middleware/uploadMiddleware");

const { addBook, getAllBooks, getBookById, updateBook, deleteBook, searchBook, filterBook } = require("../controllers/bookController");

router.get("/",getAllBooks);
router.get("/search", searchBook);
router.get("/filter", filterBook);
router.get("/:id",getBookById);

router.post("/", protect, authorizeAdmin, upload.single("image"), addBookValidation, validate, addBook);
router.put("/:id", protect, authorizeAdmin, upload.single("image"), updateBook);
router.delete("/:id", protect, authorizeAdmin, deleteBook);

module.exports = router;