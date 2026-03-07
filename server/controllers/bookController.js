const { Book } = require("../models/bookModel");


const addBook = async(req,res) => {
    try{
        const {title, author, description, price, category, stock, image } = req.body;

        const book = await Book.create({ title, author, description, price, category, stock, image });

        res.status(201).json({ message: "Book Created Successfully", book});
    }catch(error){
        res.status(500).json({ error: error.message });
    }
};

const getAllBooks = async(req,res) => {
    try{
        const books = await Book.findAll();
        res.status(200).json({books});
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Internal Server error"});
    }
}

const getBookById = async(req,res) => {
    try{
        const book = await Book.findByPk(req.params.id);

        if(!book){
            return res.status(404).json({message: "Book not found"});
        }

        res.status(200).json({book});
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Internal Server error"});
    }
};

const updateBook = async(req,res) => {
    try{
        const { title, author, description, price, category, stock, image } =  req.body;

        const book = await Book.findByPk(req.params.id);

        if(!book){
            return res.status(404).json({message: "Book not found"});
        }

        await book.update({title, author, description, price, category, stock, image});
        res.status(200).json({message: "Book updated successfully", book});
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Internal Server error"});
    }
};

const deleteBook = async(req,res) => {
    try{
        const book = await Book.findByPk(req.params.id);

        if(!book){
            return res.status(404).json({message: "Book not found"});
        }

        await book.destroy();
        res.status(200).json({message: "Book deleted successfully"});
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Internal server error"});
    }
};


module.exports = { addBook, getAllBooks, getBookById, updateBook, deleteBook };