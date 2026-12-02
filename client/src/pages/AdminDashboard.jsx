import { useState, useEffect } from "react";
import { getDashboardStatus } from "../services/adminService";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import "./AdminDashboard.css";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState({ totalUsers: 0, totalBooks: 0, totalOrders: 0, topBooks: [], totalRevenue: "" });

    useEffect(() => {
        let isActive = true;
        getDashboardStatus()
            .then((data) => {
                if (isActive) setStatus(data);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
    }, []);

    return (
        <div className="dashboard-bg">
            <div className="container mt-5">
                <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap">
                    <h2 className="text-center fs-2 fw-bold">Admin Dashboard</h2>

                    <span className="badge bg-dark text-warning fs-5 px-4 py-3 rounded-4 shadow">
                        Total Revenue: 💰 ₹{Number(status.totalRevenue || 0).toFixed(2)}
                    </span>
                </div>

                <div className="row text-center mb-5">
                    <div className="col-lg-4 mb-4">
                        <div className="card stat-card p-4 text-center bg-white shadow"
                            onClick={() => navigate("/admin/books")}>
                            <h5 className="fw-bold">📚 Total Books</h5>
                            <h2 className="fw-bold text-primary">{status.totalBooks}</h2>
                        </div>
                    </div>

                    <div className="col-lg-4 mb-4">
                        <div className="card stat-card p-4 text-center bg-white shadow"
                            onClick={() => navigate("/admin/users")}>
                            <h5 className="fw-bold">👤 Total Users</h5>
                            <h2 className="fw-bold text-warning">{status.totalUsers}</h2>
                        </div>
                    </div>

                    <div className="col-lg-4 mb-4">
                        <div className="card stat-card p-4 text-center bg-white shadow"
                            onClick={() => navigate("/admin/orders")}>
                            <h5 className="fw-bold">🛒 Total Orders</h5>
                            <h2 className="fw-bold text-success">{status.totalOrders}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-lg-8 col-md-12 mx-auto">
                    <div className="chart-card p-4 shadow">
                        <h4 className="text-center fw-bold mb-4">📈 Most Sold Books</h4>

                        {status.topBooks?.length === 0 ? (
                            <p className="text-center text-muted">No sales data available</p>
                        ) : (
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={status.topBooks} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" />
                                    <YAxis type="category" dataKey="title" width={120} />
                                    <Tooltip />
                                    <Bar dataKey="totalSold" fill="#ba920d" radius={[0, 10, 10, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;