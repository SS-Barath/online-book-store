import { useState, useEffect } from "react";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";
import { toast } from "react-toastify";
import { createCategory, updateCategory, deleteCategory, getAllCategories } from "../services/categoryService";

const ManageCategories = () => {
    
    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState("");
    const [categoryEditId, setCategoryEditId] = useState(null);

    const fetchCategories = async () => {
        const data = await getAllCategories();
        setCategories(data.categories);
    };

    useEffect(() => {
        let isActive = true;
        getAllCategories()
            .then((data) => {
                if (isActive) setCategories(data.categories);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
    }, []);

    const handleEditCategory = (cat) => {
        setCategoryName(cat.name);
        setCategoryEditId(cat.id);
    }

    const handleCategorySubmit = async (e) => {
        e.preventDefault();

        if (!categoryName) {
            toast.error("Category name required");
            return;
        }

        if (categoryEditId) {
            await updateCategory(categoryEditId, { name: categoryName });
            toast.success("Category updated");
        } else {
            await createCategory({ name: categoryName });
            toast.success("Category created");
        }

        setCategoryName("");
        setCategoryEditId(null);
        fetchCategories();
    };

    const handleDeleteCategory = async (id) => {
        toast(({ closeToast }) => (
            <div>
                <p>Delete this category?</p>

                <div className="d-flex gap-2 mt-2">
                    <Button className="btn btn-danger btn-sm" text="Yes" onClick={async () => {
                        try {
                            await deleteCategory(id);
                            toast.success("Category Deleted");
                            fetchCategories();
                        } catch {
                            toast.error("Category has books.Cannot delete");
                        }
                        closeToast();
                    }}
                    />

                    <Button className="btn btn-secondary btn-sm" text="Cancel" onClick={closeToast} />
                </div>
            </div>
        ))
    };

    return (
        <div className="container mb-5">
            <h4 className="text-center mt-4 fw-bold">Manage Categories</h4>

            <div className="card shadow mt-3 p-3">
                <form onSubmit={handleCategorySubmit} className="mb-3">
                    <div className="d-flex gap-2">
                        <InputField type="text" placeholder="Enter category name" className="form-control" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} />

                        <Button className="btn btn-danger me-2 py-2 my-4" text={categoryEditId ? "Update" : "Add"} />
                    </div>
                </form>

                <div className="mb-4">
                    {categories.map((cat) => (
                        <div key={cat.id} className="d-flex justify-content-between align-items-center border p-2 mb-2">
                            <span>{cat.name}</span>

                            <div>
                                <Button className="btn btn-warning me-2" text="Edit" onClick={() => handleEditCategory(cat)} />
                                <Button className="btn btn-danger" text="Delete" onClick={() => handleDeleteCategory(cat.id)} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
};

export default ManageCategories;