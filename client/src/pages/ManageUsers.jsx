import { useState, useEffect } from "react";
import { getAllUsers, deleteUser } from "../service/adminService";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsers();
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
        if (!window.confirm("Are you sure to delete this user?")) return;

        try{
            await deleteUser(id);
            fetchUsers();
        }catch(error) {
            alert("User has purchased books. Cannot delete.");
        }
    };

    return (
        <div className="container mt-5">
            <div className="text-center">
                <Button className="btn btn-secondary fw-bold mb-3" text="Back to Dashboard" onClick={() => navigate("/admin/dashboard")} />
            </div>

            <div className="row text-center mt-5">
                <h3 className="mb-3"> Manage Users</h3>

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

                        {users.map((user) => (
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
        </div>
    )
};

export default ManageUsers;