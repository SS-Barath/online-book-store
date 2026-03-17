const { Book } = require("../models/bookModel");
const { Op } = require("sequelize");
const { OrderItem } = require("../models/orderItemModel");

const addBook = async (req, res) => {
  try {
    if(!req.file){
        return res.status(400).json({ message: "Image is requried"});
    }

    const { title, author, description, price, category, stock } = req.body;

    const image = `/uploads/${req.file.filename}`;

    const book = await Book.create({ title, author, description, price, category, stock, image });

    res.status(201).json({ message: "Book Created Successfully", book });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll();
    res.status(200).json({ books });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server error" });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ book });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server error" });
  }
};

const searchBook = async (req, res) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({ message: "Title query is required" });
    }

    const books = await Book.findAll({
      where: {
        title: {
          [Op.like]: `%${title}%`,
        },
      },
    });

    res.status(200).json({ books });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const { title, author, description, price, category, stock } = req.body;

    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    let image = book.image;

    if(req.file) {
      image = `/uploads/${req.file.filename}`;
    }

    await book.update({ title, author, description, price, category, stock, image });
    
    res.status(200).json({ message: "Book updated successfully", book });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server error" });
  }
};

const filterBook = async(req, res) => {
    try {
        const { minPrice, maxPrice, category } = req.query;

        const filters = {};

        if(minPrice && maxPrice) {
            filters.price = {[Op.between]: [minPrice, maxPrice]};
        }

        if(category) {
            filters.category = category;
        }

        const books = await Book.findAll({ where: filters});

        res.status(200).json({ books });
    }catch(error){
        console.error(error);
        res.status(500).json({ message: error.message});
    }
};

const deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;

    const book = await Book.findByPk(bookId);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const purchasedBook = await OrderItem.findOne({
      where: {bookId: bookId}
    });

    if(purchasedBook){
      return res.status(400).json({
        message: "This book has been purchased by users. Cannot delete."
      });
    }
    
    await book.destroy();
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { addBook, getAllBooks, getBookById, searchBook, updateBook, filterBook, deleteBook };
