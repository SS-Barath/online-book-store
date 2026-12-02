const { Book } = require ("../models/bookModel");
const { Category } = require ("../models/categoryModel");

const createCategoryService = async({name}) => {
    if(!name || !name.trim()){
        throw new Error("Category name is required");
    }

    name = name.trim();

    const existing = await Category.findOne({ where: { name }});

    if(existing) {
        throw new Error("Category already exists");
    }

    const category = await Category.create({name});
    return category;
};

const getAllCategoriesService = async () => {
    return await Category.findAll();
};

const updateCategoryService = async(id, name) => {
    if(!name || !name.trim()){
        throw new Error("Category name is required");
    };

    const category = await Category.findByPk(id);

    if(!category){
        throw new Error("Category not found");
    }

    category.name = name.trim();
    await category.save();
    return category;
};

const deleteCategoryService = async(id) => {
    const category = await Category.findByPk(id);

    if(!category) {
        throw new Error("Category not found");
    }

    const books = await Book.findOne({ where: { categoryId: id}});

    if(books) {
        throw new Error("Category has books. Cannot delete.");
    }

    await category.destroy();
    return true;
}

module.exports = { createCategoryService, getAllCategoriesService, updateCategoryService, deleteCategoryService };