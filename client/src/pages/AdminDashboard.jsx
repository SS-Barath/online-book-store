import { useState, useEffect } from "react";
import { getDashboardStatus } from "../service/adminService";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const AdminDashboard = () => {

    const navigate = useNavigate();
    const [status, setStatus] = useState({ totalUsers: 0, totalBooks: 0, totalOrders: 0, topBooks: [], totalRevenue: "" });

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
            <div className="d-flex justify-content-between align-items-center mb-5">
                 <h2 className="text-center fs-2 fw-bold">Admin Dashboard</h2>

                <span className="badge bg-dark text-warning fs-5 px-4 py-3 rounded-4 shadow">
                    Total Revenue: 💰 {status.totalRevenue ? `${status.totalRevenue.toFixed(2)}` : "$0.00"}
                </span>
            </div>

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

            <div className="row mt-5 mb-5">
                <div className="col-lg-6 col-md-12 mx-auto p-4 bg-light border border-dark">
                    <h3 className="text-center fw-bold mb-4">Most Sold Books</h3>

                    {status.topBooks?.length === 0 ? (
                        <p className="text-center text-muted fs-3 fw-bold">No sales data available</p>
                    ) : (
                        <div className="" style={{ height: "300px" }}>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={status.topBooks} layout="vertical" margin={{left: 20}}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" />
                                    <YAxis type="category" dataKey="title" width={100} />
                                    <Tooltip />
                                    <Bar dataKey="totalSold" fill="#ba8b02" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;