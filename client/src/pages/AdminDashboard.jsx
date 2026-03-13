import { useState, useEffect } from "react";
import { getDashboardStatus } from "../service/adminService";
import { getAllBooks, createBook, updateBook, deleteBook } from "../service/bookService";
import Button from "../components/button/Button";
import { getAllOrders, updateOrderStatus } from "../service/orderService";

const AdminDashboard = () => {

    const [status, setStatus] = useState({ totalUsers: 0, totalBooks: 0, totalOrders: 0 });
    const [books, setBooks] = useState([]);
    const [formData, setFormData] = useState({ title: "", author: "", description: "", price: "", category: "", stock: "", image: "" });
    const [editId, setEditId] = useState(null);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchStatus();
        fetchBooks();
        fetchOrders();
    }, []);

    const fetchStatus = async () => {
        try {
            const data = await getDashboardStatus();
            setStatus(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchBooks = async () => {
        const data = await getAllBooks();
        setBooks(data.books);
    };

    const fetchOrders = async () => {
        try{
            const data = await getAllOrders();
            setOrders(data.orders);
        }catch (error) {
            console.error(error);
        }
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
        if(formData.image){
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
        fetchStatus();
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
        await deleteBook(id);
        fetchBooks();
        fetchStatus();
    };

    const handleStatusChange = async (orderId, status) => {
        await updateOrderStatus(orderId, status);
        fetchOrders();
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case "Pending" :
                return <span className="badge bg-warning text-dark fs-6 w-75">Pending</span>;
            case "Shipped" :
                return <span className="badge bg-primary fs-6 w-75">Shipped</span>;
            case "Delivered" :
                return <span className="badge bg-success fs-6 w-75">Delivered</span>;
            case "Cancelled" :
                return <span className="badge bg-danger fs-6 w-75">Cancelled</span>;
            default:
                return status;
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Admin Dashboard</h2>

            <div className="row text-center mb-5">
                <div className="col-lg-4 mb-4">
                    <div className="card shadow p-4">
                        <h4>Total Books </h4>
                        <h2 className="text-primary fw-bold">{status.totalBooks}</h2>
                    </div>
                </div>

                <div className="col-lg-4 mb-4">
                    <div className="card shadow p-4">
                        <h4>Total Users </h4>
                        <h2 className="text-primary fw-bold">{status.totalUsers}</h2>
                    </div>
                </div>

                <div className="col-lg-4 mb-4">
                    <div className="card shadow p-4">
                        <h4>Total Orders </h4>
                        <h2 className="text-primary fw-bold">{status.totalOrders}</h2>
                    </div>
                </div>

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
                            <input type="file" name="image" className="form-control" onChange={(e) => setFormData({...formData, image: e.target.files[0]}) } />
                        </div>

                    </div>

                    <Button className="btn btn-primary mt-3" text={editId ? "Update Book" : "Add Book"} />
                </form>

                <table className="table table-bordered">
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


                <h3 className="mt-5 mb-3"> Manage Orders</h3>

                <table className="table table-bordered">

                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>User</th>
                            <th>TotalAmount</th>
                            <th>Address</th>
                            <th>City</th>
                            <th>Pincode</th>
                            <th>Phone Number</th>
                            <th>Status</th>
                            <th>Update Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.userId}</td>
                                <td>{order.totalAmount}</td>
                                <td>{order.address}</td>
                                <td>{order.city}</td>
                                <td>{order.pincode}</td>
                                <td>{order.phone}</td>
                                <td>{getStatusBadge(order.status)}</td>
                                <td>
                                    <select className="form-control text-center" value={order.status} onChange={(e) => handleStatusChange(order.id, e.target.value)}>
                                        <option value="Pending">Pending</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;