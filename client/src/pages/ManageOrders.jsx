import { useState, useEffect } from "react"
import { getAllOrders, updateOrderStatus } from "../service/orderService";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const data = await getAllOrders();
            setOrders(data.orders);
        } catch (error) {
            console.error(error);
        }
    };

    const handleStatusChange = async (orderId, status) => {
        await updateOrderStatus(orderId, status);
        fetchOrders();
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "Pending":
                return <span className="badge bg-warning text-dark fs-6">Pending</span>;
            case "Shipped":
                return <span className="badge bg-primary fs-6">Shipped</span>;
            case "Delivered":
                return <span className="badge bg-success fs-6">Delivered</span>;
            case "Cancelled":
                return <span className="badge bg-danger fs-6">Cancelled</span>;
            default:
                return status;
        }
    };

    return (
        <div className="container mt-5">
            <div className="text-center">
                <Button className="btn btn-secondary mb-3" text="Back to Dashboard" onClick={() => navigate("/admin/dashboard")} />
            </div>

            <div className="row text-center mt-5">
                <h3 className="fw-bold mb-3"> Manage Orders</h3>

                <table className="table table-bordered border-dark">

                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>User</th>
                            <th>Books</th>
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
                                <td>{order.User?.name}</td>
                                <td>
                                    {order.OrderItems?.map((item) => (
                                        <div key={item.id}>
                                            {item.Book?.title} (x{item.quantity})
                                        </div>
                                    ))}
                                </td>
                                <td>{order.totalAmount}</td>
                                <td>{order.address}</td>
                                <td>{order.city}</td>
                                <td>{order.pincode}</td>
                                <td>{order.phone}</td>
                                <td>{getStatusBadge(order.status)}</td>
                                <td>
                                    <select className="form-control text-center" value={order.status} onChange={(e) => handleStatusChange(order.id, e.target.value)} disabled={order.status === "Cancelled"}>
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
    )
};

export default ManageOrders;