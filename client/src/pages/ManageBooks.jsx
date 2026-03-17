import { useState, useEffect } from "react";
import { getAllBooks, createBook, updateBook, deleteBook } from "../service/bookService";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";

const ManageBooks = () => {
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({ title: "", author: "", description: "", price: "", category: "", stock: "", image: "" });

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        const data = await getAllBooks();
        setBooks(data.books);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = new FormData();
        form.append("title", formData.title);
        form.append("author", formData.author);
        form.append("description", formData.description);
        form.append("price", formData.price);
        form.append("category", formData.category);
        form.append("stock", formData.stock);
        if (formData.image) {
            form.append("image", formData.image);
        }

        if (editId) {
            await updateBook(editId, form);
        } else {
            await createBook(form);
        }

        setFormData({ title: "", author: "", description: "", price: "", category: "", stock: "", image: "" });

        setEditId(null);
        fetchBooks();
    };

    const handleEdit = (book) => {
        setFormData({
            title: book.title || "",
            author: book.author || "",
            description: book.description || "",
            price: book.price || "",
            category: book.category || "",
            stock: book.stock || "",
            image: ""
        });
        setEditId(book.id);
    };

    const handleDelete = async (id) => {
        if(!window.confirm("Are you sure to delete this book?")) return;

        try{
            await deleteBook(id);
            fetchBooks();
        }catch(error){
            alert("This book has been purchased by users. Cannot delete.");
        }    
    };

    return (
        <div className="container mt-5">

            <div className="text-center">
                <Button className="btn btn-secondary mb-3" text="Back to Dashboard" onClick={() => navigate("/admin/dashboard")} />
            </div>

            <div className="row text-center mb-5">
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
                            <input type="text" name="category" placeholder="Category" className="form-control" value={formData.category} onChange={handleChange} />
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

                <table className="table table-bordered border-dark">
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
                                <td>{book.category}</td>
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