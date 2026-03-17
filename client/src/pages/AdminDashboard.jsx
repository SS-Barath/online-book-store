import { useState, useEffect } from "react";
import { getDashboardStatus } from "../service/adminService";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {

    const navigate = useNavigate();
    const [status, setStatus] = useState({ totalUsers: 0, totalBooks: 0, totalOrders: 0 });

    useEffect(() => {
        fetchStatus();
    }, []);

    const fetchStatus = async () => {
        try {
            const data = await getDashboardStatus();
            setStatus(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-5 fs-2 fw-bold">Admin Dashboard</h2>

            <div className="row text-center mb-5">
                <div className="col-lg-4 mb-5 px-4">
                    <div className="card shadow p-5 cursor-pointer btn btn-outline-dark border-dark rounded-4" onClick={() => navigate("/admin/books")}>
                        <h4 className="fw-bold fs-2">Total Books </h4>
                        <h2 className="text-primary fw-bold">{status.totalBooks}</h2>
                    </div>
                </div>

                <div className="col-lg-4 mb-5 px-4">
                    <div className="card shadow p-5 cursor-pointer btn btn-outline-warning border-dark rounded-4" onClick={() => navigate("/admin/users")}>
                        <h4 className="fw-bold fs-2">Total Users </h4>
                        <h2 className="text-primary fw-bold">{status.totalUsers}</h2>
                    </div>
                </div>

                <div className="col-lg-4 mb-4 px-4">
                    <div className="card shadow p-5 cursor-pointer btn btn-outline-info border-dark rounded-4" onClick={() => navigate("/admin/orders")}>
                        <h4 className="fw-bold fs-2">Total Orders </h4>
                        <h2 className="text-primary fw-bold">{status.totalOrders}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;