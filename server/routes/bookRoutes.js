const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

const { addBook, getAllBooks, getBookById, updateBook, deleteBook, searchBook, filterBook } = require("../controllers/bookController");

router.get("/",getAllBooks);
router.get("/search", searchBook);
router.get("/filter", filterBook);
router.get("/:id",getBookById);

router.post("/", protect, authorizeAdmin, addBook);
router.put("/:id", protect, authorizeAdmin, updateBook);
router.delete("/:id", protect, authorizeAdmin, deleteBook);

module.exports = router;