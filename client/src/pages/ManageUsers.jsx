import { useState, useEffect } from "react";
import { getAllUsers, deleteUser } from "../services/adminService";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import InputField from "../components/inputfield/InputField";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();
    const [page, setPage] = useState(1);
    const [searchUser, setSearchUser] = useState("");

    const currentUser = JSON.parse(sessionStorage.getItem("user")) || {};

    useEffect(() => {
        let isActive = true;
        getAllUsers()
            .then((data) => {
                if (isActive) setUsers(data.users);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await getAllUsers();
            setUsers(data.users);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDeleteUser = async (id) => {
        toast(({ closeToast }) => (
            <div>
                <p>Are you sure to delete this user?</p>

                <div className="d-flex gap-2 mt-2">
                    <Button className="btn btn-danger btn-sm" text="Yes" onClick={async () => {
                        try {
                            await deleteUser(id);
                            toast.success("User deleted successfully!");
                            fetchUsers();
                        } catch (error) {
                            console.error(error.response);
                            toast.error(error.response?.data?.message || "Something went wrong");
                        }
                        closeToast();
                    }} />

                    <Button className="btn btn-secondary btn-sm" text="Cancel" onClick={closeToast} />
                </div>
            </div>
        ));
    };

    const filteredData = users.filter((user) => {
        const filterUser = searchUser ? user?.name?.toLowerCase().includes(searchUser.toLowerCase()) : true;

        const filterRole = currentUser.role === "admin" ? user.role === "user" : true;
        
        return filterUser && filterRole;
    });

    const recordsPerPage = 10;
    const startPage = (page - 1) * recordsPerPage;
    const endPage = startPage + recordsPerPage;
    const paginatedData = filteredData.slice(startPage, endPage);
    const totalPages = Math.max(1, Math.ceil(filteredData.length / recordsPerPage));

    return (
        <div className="container mt-5">
            <div className="text-center">
                <Button className="btn btn-secondary fw-bold mb-3" text="Back to Dashboard" onClick={() => navigate("/admin/dashboard")} />
            </div>

            <div className="row text-center mt-5">
                <h3 className="mb-3 fw-bold"> Manage Users</h3>

                <div className="mb-3 w-25 mx-auto">
                    <InputField type="text" placeholder="Search by name" className="form-control" value={searchUser} onChange={(e) => setSearchUser(e.target.value)} />
                </div>

                <table className="table table-bordered border-dark">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {paginatedData.map((user) => (
                            // if(user.id === currentUser.id) return false;

                            // if (currentUser.role === "admin" && user.role !== "user") return false;

                            // return true;
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        <Button className="btn btn-danger btn-sm fw-bold" text="Delete" onClick={() => handleDeleteUser(user.id)} />
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>

            <div className="d-flex justify-content-between align-items-center mt-3 mb-4">
                <Button className="btn btn-outline-primary fw-bold" text="Prev" disabled={page <= 1} onClick={() => setPage((prev) => Math.max(1, prev - 1))} />
                <span className="fw-semibold"> Page {page} of {totalPages} </span>
                <Button className="btn btn-outline-primary fw-bold" text="Next" disabled={page >= totalPages} onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))} />
            </div>
        </div>
    )
};

export default ManageUsers;