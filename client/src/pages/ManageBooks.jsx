import { useState, useEffect } from "react";
import { getAllBooks, createBook, updateBook, deleteBook } from "../service/bookService";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";
import { createCategory, getAllCategories, updateCategory, deleteCategory } from "../service/categoryService";
import InputField from "../components/inputfield/InputField";
import { toast } from "react-toastify";

const ManageBooks = () => {
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({ title: "", author: "", description: "", price: "", categoryId: "", stock: "", image: "" });
    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState("");
    const [categoryEditId, setCategoryEditId] = useState(null);
    
    useEffect(() => {
        fetchBooks();
        fetchCategories();
    }, []);

    const fetchBooks = async () => {
        const data = await getAllBooks();
        setBooks(data.books);
    };

    const fetchCategories = async () => {
        const data = await getAllCategories();
        setCategories(data.categories);
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleEditCategory = (cat) => {
        setCategoryName(cat.name);
        setCategoryEditId(cat.id);
    }

    const handleCategorySubmit = async(e) => {
        e.preventDefault();

        if(!categoryName){
            toast.error("Category name required");
            return;
        }

        if(categoryEditId){
            await updateCategory(categoryEditId, { name: categoryName });
        }else{
            await createCategory({ name: categoryName });
        }

        setCategoryName("");
        setCategoryEditId(null);
        fetchCategories();
    };

    const handleDeleteCategory = async (id) => {
        toast(({closeToast}) => (
            <div>
                <p>Delete this category?</p>

                <div className="d-flex gap-2 mt-2">
                    <Button className="btn btn-danger btn-sm" text="Yes" onClick={async() => {
                        try {
                            await deleteCategory(id);
                            toast.success("Category Deleted");
                            fetchCategories();
                        } catch(error) {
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = new FormData();
        form.append("title", formData.title);
        form.append("author", formData.author);
        form.append("description", formData.description);
        form.append("price", formData.price);
        form.append("categoryId", Number(formData.categoryId));
        form.append("stock", formData.stock);
        if (formData.image) {
            form.append("image", formData.image);
        }

        if (editId) {
            await updateBook(editId, form);
        } else {
            await createBook(form);
        }

        setFormData({ title: "", author: "", description: "", price: "", categoryId: "", stock: "", image: "" });
        setEditId(null);
        fetchBooks();
    };

    const handleEdit = (book) => {
        setFormData({
            title: book.title || "",
            author: book.author || "",
            description: book.description || "",
            price: book.price || "",
            categoryId: book.categoryId || "",
            stock: book.stock || "",
            image: ""
        });
        setEditId(book.id);
    };

    const handleDelete = async (id) => {
        toast(({closeToast}) => {
            return (
            <div>
                <p>Are you sure to delete this book?</p>

                <div className="d-flex gap-2 mt-2">
                    <Button className="btn btn-danger btn-sm" text="Yes" onClick={async () => {
                        try {
                            await deleteBook(id);
                            toast.success("Book deleted successfully!");
                            fetchBooks();
                        }catch(error){
                            toast.error("This book has been purchased. Cannot delete.");
                        }

                        closeToast();
                    }}
                    />

                    <Button className="btn btn-secondary btn-sm" text="Cancel" onClick={closeToast} />
                </div>
            </div>
            )
        });
    };

    return (
        <div className="container mt-5">

            <div className="text-center">
                <Button className="btn btn-secondary mb-3" text="Back to Dashboard" onClick={() => navigate("/admin/dashboard")} />
            </div>

            <div className="row text-center mb-5">
                <div className="card shadow mt-3 p-3">

                    <form onSubmit={handleSubmit} className="mb-4">
                        <div className="row">
                            <div className="col-md-3 p-2">
                                <input type="text" name="title" placeholder="Title" className="form-control" value={formData.title} onChange={handleChange} />
                            </div>
                            <div className="col-md-3 p-2">
                                <input type="text" name="author" placeholder="Author" className="form-control" value={formData.author} onChange={handleChange} />
                            </div>
                            <div className="col-md-3 p-2">
                                <input type="text" name="description" placeholder="Description" className="form-control" value={formData.description} onChange={handleChange} />
                            </div>
                            <div className="col-md-3 p-2">
                                <input type="number" name="price" placeholder="Price" className="form-control" value={formData.price} onChange={handleChange} />
                            </div>
                            <div className="col-md-3 p-2">
                                <select name="categoryId" className="form-control" value={formData.categoryId} onChange={handleChange}>
                                    <option value="">Select Category</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-3 p-2">
                                <input type="text" name="stock" placeholder="Stock" className="form-control" value={formData.stock} onChange={handleChange} />
                            </div>
                            <div className="col-md-3 p-2 w-50">
                                <input type="file" name="image" className="form-control" onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })} />
                            </div>
                        </div>

                        <Button className="btn btn-primary mt-3" text={editId ? "Update Book" : "Add Book"} />
                    </form>
                </div>

                <h4 className="text-center mt-4 fw-bold">Manage Categories</h4>

                <div className="card shadow mt-3">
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
                <h3 className="text-center mt-4 fw-bold fs-3 mt-5">Manage Books</h3>
                <table className="table table-bordered border-dark mt-2">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {books.map((book) => (
                            <tr key={book.id}>

                                <td>
                                    <img src={book?.image?.startsWith("http") ? book.image : `http://localhost:4000${book?.image}`} width="50" alt="" />
                                </td>

                                <td>{book.title}</td>
                                <td>{book.author}</td>
                                <td>{book.description}</td>
                                <td>{book.price}</td>
                                <td>{book.Category?.name}</td>
                                <td>{book.stock}</td>

                                <td>
                                    <Button className="btn btn-warning w-100 my-3" text="Edit" onClick={() => handleEdit(book)} />

                                    <Button className="btn btn-danger w-100" text="Delete" onClick={() => handleDelete(book.id)} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ManageBooks;