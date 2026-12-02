import { useState, useEffect } from "react"
import { getAllOrders, updateOrderStatus } from "../services/orderService";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";
import InputField from "../components/inputfield/InputField";

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);
    const [page, setPage] = useState(1);
    const [searchUser, setSearchUser] = useState("");
    const [searchStatus, setSearchStatus] = useState("");
    const [searchCity, setSearchCity] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        let isActive = true;
        getAllOrders()
            .then((data) => {
                if (isActive) setOrders(data.orders);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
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

    const filteredData = orders.filter((order) => {
        const filterUser = searchUser ? order.User?.name.toLowerCase().includes(searchUser.toLowerCase()) : true;

        const filterCity = searchCity ? order.city.toLowerCase().includes(searchCity.toLowerCase()) : true;

        const filterStatus = searchStatus ? order.status === searchStatus : true;
        
        return filterUser && filterStatus && filterCity;
    });

    const recordsPerPage = 10;
    const startPage = (page - 1) * recordsPerPage;
    const endPage = startPage + recordsPerPage;
    const paginatedData = filteredData.slice(startPage, endPage);
    const totalPages = Math.max(1, Math.ceil(filteredData.length / recordsPerPage));

    return (
        <div className="container mt-5">
            <div className="text-center">
                <Button className="btn btn-secondary mb-3" text="Back to Dashboard" onClick={() => navigate("/admin/dashboard")} />
            </div>

            <div className="row text-center mt-5">
                <h3 className="fw-bold mb-3"> Manage Orders</h3>

                <div className="row mb-4">
                    <div className="col-md-4 mb-2">
                        <InputField type="text" placeholder="Search user name" className="form-control" value={searchUser} onChange={(e) => setSearchUser(e.target.value)} />
                     </div> 
                    
                    <div className="col-md-4 mt-4 mb-2">
                        <select className="form-control" value={searchStatus} onChange={(e) => setSearchStatus(e.target.value)}>
                            <option value = "">All Statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>

                     <div className="col-md-4 mb-2">
                        <InputField type="text" placeholder="Search city" className="form-control" value={searchCity} onChange={(e) => setSearchCity(e.target.value)} />
                     </div> 
                </div>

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
                        {paginatedData.map((order) => (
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

            <div className="d-flex justify-content-between align-items-center mt-3 mb-4">
                <Button className="btn btn-outline-primary fw-bold" text="Prev" disabled= {page <= 1} onClick={() => setPage((prev) => Math.max(1, prev-1))} />
                <span className="fw-semibold"> Page {page} of {totalPages} </span>
                <Button className="btn btn-outline-primary fw-bold" text="Next" disabled={page >= totalPages} onClick={() => setPage((prev) => Math.min(totalPages, prev+1))}/>
            </div> 
        </div>
    )
};

export default ManageOrders;