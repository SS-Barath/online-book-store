import { useEffect, useState } from "react";
import { getAllBooks, deleteBook } from "../services/bookService";
import Button from "../components/button/Button";
import InputField from "../components/inputfield/InputField";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AddBook from "../components/addbook/AddBook";
import { getAllCategories } from "../services/categoryService";

const ManageBooks = () => {
    const navigate = useNavigate();

    const [page, setPage] = useState(1);
    const [books, setBooks] = useState([]);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({ title: "", author: "", description: "", price: "", categoryId: "", stock: "", image: "" });
    const [categories, setCategories] = useState([]);

    const [searchBook, setSearchBook] = useState("");
    const [searchCategory, setSearchCategory] = useState("");

    const fetchBooks = async () => {
        const data = await getAllBooks();
        setBooks(data.books);
    };

    useEffect(() => {
        let isActive = true;
        Promise.all([getAllBooks(), getAllCategories()])
            .then(([bookData, categoryData]) => {
                if (!isActive) return;
                setBooks(bookData.books);
                setCategories(categoryData.categories);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
    }, []);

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
        toast(({ closeToast }) => {
            return (
                <div>
                    <p>Are you sure to delete this book?</p>

                    <div className="d-flex gap-2 mt-2">
                        <Button className="btn btn-danger btn-sm" text="Yes" onClick={async () => {
                            try {
                                await deleteBook(id);
                                toast.success("Book deleted successfully!");
                                fetchBooks();
                            } catch {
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

    const filteredData = books.filter((book) => {
        const filterBook = searchBook ? book.title.toLowerCase().includes(searchBook.toLowerCase()) : true;

        const filterCategory = searchCategory ? book.Category?.name?.toLowerCase().includes(searchCategory.toLowerCase()) : true;

        return filterBook && filterCategory;
    });

    const recordsPerPage = 5;
    const startPage = (page - 1) * recordsPerPage;
    const endPage = startPage + recordsPerPage;
    const paginatedData = filteredData.slice(startPage, endPage);
    const totalPages = Math.max(1, Math.ceil(filteredData.length / recordsPerPage));

    return (
        <div className="container mt-5">

            <div className="text-center">
                <Button className="btn btn-secondary mb-3" text="Back to Dashboard" onClick={() => navigate("/admin/dashboard")} />
            </div>

            <AddBook formData={formData} setFormData={setFormData} editId={editId} setEditId={setEditId} categories={categories} refreshBooks={fetchBooks} />

            <div className="text-center ">
                <Button className="w-50 fw-bold mt-3 mb-3 btn btn-outline-success fs-4" text="Manage Categories" onClick={() => navigate('/admin/managecategories')} />
            </div>

            <h3 className="text-center mt-4 fw-bold fs-3 mt-5">Manage Books</h3>
            <div className="row mb-4 justify-content-center">
                <div className="col-md-4 mb-2">
                    <InputField type="text" placeholder="Search book title" className="form-control" value={searchBook} onChange={(e) => setSearchBook(e.target.value)} />
                </div>

                <div className="col-md-4 mb-2">
                    <InputField type="text" placeholder="Search category" className="form-control" value={searchCategory} onChange={(e) => setSearchCategory(e.target.value)} />
                </div>
            </div>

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
                    {paginatedData.map((book) => (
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

            <div className="d-flex justify-content-between align-items-center mt-3 mb-4">
                <Button className="btn btn-outline-primary fw-bold" text="Prev" disabled={page <= 1} onClick={() => setPage((prev) => Math.max(1, prev - 1))} />
                <span className="fw-semibold"> Page {page} of {totalPages} </span>
                <Button className="btn btn-outline-primary fw-bold" text="Next" disabled={page >= totalPages} onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))} />
            </div>
        </div>
    )
};

export default ManageBooks;