const { Category } = require("../models/categoryModel");
const { Book } = require("../models/bookModel");

const createCategory = async (req, res) => {
    try {
        const { name } = req.body;

        const category = await Category.create({name});

        res.json({message: "Categoty created", category});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json({categories});
    }catch(error){
        res.json({message: error.message});
    }
};

const updateCategory = async (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    const category = await Category.findByPk(id);

    if(!category) {
        return res.status(404).json({ message: "Category not found"});
    }

    category.name = name;
    await category.save();

    res.json({message: "Category updated", category});
};

const deleteCategory = async (req, res) => {
    const { id } = req.params;
    
    const category = await Category.findByPk(id);

    if(!category){
        return res.status(404).json({message: "Category not found"});
    }

    const books = await Book.findOne({where: {categoryId: id}});

    if(books){
        return res.status(400).json({message: "Category has books. Cannot delete."});
    }

    await category.destroy();

    res.json({message: "Category deleted"});
};

module.exports = { createCategory, getAllCategories, updateCategory, deleteCategory };
