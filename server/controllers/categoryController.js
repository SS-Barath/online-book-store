const { createCategoryService, getAllCategoriesService, updateCategoryService, deleteCategoryService } = require("../services/categoryService");

const createCategory = async (req, res) => {
    try {
        const category = await createCategoryService(req.body);

        res.status(201).json({message: "Categoty created successfully", category});
    }catch(error){
        res.status(400).json({message: error.message});
    }
};

const getAllCategories = async (req, res) => {
    try {
        const categories = await getAllCategoriesService();
        res.json({categories});
    }catch(error){
        res.status(400).json({message: error.message});
    }
};

const updateCategory = async (req, res) => {
    try{
        const category = await updateCategoryService(req.params.id, req.body.name);
        res.json({message: "Category updated", category});
    } catch(error){
        res.status(400).json({message: error.message});
    }
};

const deleteCategory = async (req, res) => {
    try {
        await deleteCategoryService(req.params.id);
        res.json({message: "Category deleted successfully"});
    } catch(error) {
        res.status(400).json({message: error.message});
    }
};

module.exports = { createCategory, getAllCategories, updateCategory, deleteCategory };
