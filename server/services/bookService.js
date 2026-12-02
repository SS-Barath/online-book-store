const { Book } = require ("../models/bookModel");
const { Category } = require("../models/categoryModel");
const { OrderItem } = require ("../models/orderItemModel");
const { Op } = require ("sequelize");

const addBookService = async({title, author, description, price, categoryId, stock, file}) => {
    if(!file) {
        throw new Error("Image is required");
    }

    if(!title || !author || !price || !categoryId || stock == null) {
        throw new Error("All fields are required");
    }

    price = Number(price);
    stock = Number(stock);

    const image = `/uploads/${file.filename}`;

    const book = await Book.create({ title, author, description, price, categoryId, stock, image});

    return book;
};

const updateBookService = async(bookId, data, file) => {
    const book = await Book.findByPk(bookId);

    if(!book) {
        throw new Error("Book not found");
    }

    let image = book.image;

    if(file){
        image = `/uploads/${file.filename}`;
    }

    await book.update({...data,image});

    return book;
};

const getAllBooksService = async () => {
    return await Book.findAll({
        include: [
            {
                model: Category,
                attributes: ["id", "name"],
            },
        ],
    });
};

const getBookByIdService = async (id) => {
    const book = await Book.findByPk(id);

    if(!book){
        throw new Error("Book not found");
    }

    return book;
}

const searchBookService = async(title) => {
    if(!title){
        throw new Error("Title query is required");
    }

    const data = await Book.findAll({
        where: {
            title: {
                [Op.like]: `%${title}%`,
            },
        },
        include: [
            {
                model: Category,
                attributes: ["id", "name"],
            },
        ],
    });

    return data;
};

const filterBookService = async ({minPrice, maxPrice, categoryId}) => {
    let query = {};

    if(minPrice || maxPrice){
        query.price = {};

        if(minPrice) {
            query.price[Op.gte] = Number(minPrice);
        }

        if(maxPrice) {
            query.price[Op.lte] = Number(maxPrice);
        }
    }

    if(categoryId) {
        query.categoryId = categoryId;
    }

    const books = await Book.findAll({
        where: query,
        include: [
            {
                model: Category,
                attributes: ["id","name"],
            },
        ],
    });

    return books;
};

const deleteBookService = async(bookId) => {
    const book = await Book.findByPk(bookId);

    if(!book) {
        throw new Error("Book not found");
    }

    const purchasedBook = await OrderItem.findOne({
        where: {bookId},
    });

    if(purchasedBook) {
        throw new Error("This book has been purchased by users.Cannot delete.");
    }

    await book.destroy();
    return true;
};

module.exports = { addBookService, updateBookService, getAllBooksService, getBookByIdService, searchBookService, filterBookService, deleteBookService };