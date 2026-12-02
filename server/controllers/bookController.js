const { addBookService, updateBookService, filterBookService, deleteBookService, getAllBooksService, getBookByIdService, searchBookService } = require("../services/bookService");

const addBook = async (req, res) => {
  try {
    const data = await addBookService({...req.body, file: req.file });
    res.status(201).json({ message: "Book Created Successfully", data });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const books = await getAllBooksService();
    res.status(200).json({ books });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const books = await getBookByIdService(req.params.id);
    res.status(200).json({ books });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const searchBook = async (req, res) => {
  try {
    const books = await searchBookService(req.query.title);
    res.status(200).json({ books });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const result = await updateBookService(req.params.id, req.body, req.file);
    res.status(200).json({ message: "Book updated successfully", result });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const filterBook = async (req, res) => {
  try {
    const books = await filterBookService(req.query);
    res.status(200).json({ books });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const result = await deleteBookService(req.params.id);
    res.status(200).json({ message: "Book deleted successfully", result });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { addBook, getAllBooks, getBookById, searchBook, updateBook, filterBook, deleteBook, };
