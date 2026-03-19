import { useState, useEffect } from "react";
import Button from "../components/button/Button";
import InputField from "../components/inputfield/InputField";
import { Link, useNavigate } from "react-router-dom";
import { updateProfile } from "../service/authService";
import { toast } from "react-toastify";

const Profile = () => {
    const [user, setUser] = useState(null);
    const [isEdit, setIsEdit] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "" });
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem("user");

        if (userData && userData !== 'undefined') {
            const parsedUser = JSON.parse(userData);
            setUser(parsedUser);
            setFormData({
                name: parsedUser.name,
                email: parsedUser.email
            });
        }
    }, []);

    if (!user) {
        return <p className="text-center mt-5 fw-bold fs-3">No user data found</p>;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        });
    };

    const handleSave = async () => {
        try {
            const response = await updateProfile(formData);

            const updatedUser = response.user;

            setUser(updatedUser);
            toast.success("Profile Updated Successfully!");
            localStorage.setItem("user", JSON.stringify(updatedUser));
            setIsEdit(false);
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">My Profile</h2>

            <div className="card shadow p-5  fs-4">

                <div className="mb-3">
                    <strong> Name: </strong>
                    {isEdit ? (<InputField type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} />) : (user.name)}
                </div>

                <div className="mb-3">
                    <strong> Email ID: </strong>
                    {isEdit ? (<InputField type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />) : (user.email)}
                </div>

                {(user.role === "admin" || user.role === "super-admin") && (
                    <div className="mb-3">
                        <strong> Role: </strong> {user.role}
                    </div>
                )}

            </div>

            <div className="text-center my-4">
                {isEdit ? (
                    <Button className="btn btn-success mt-3 px-4 py-3 fs-3 fw-bold mx-4 w-50" text="Save Profile" onClick={handleSave} />) : (
                    <Button className="btn btn-primary mt-3 px-4 py-3 fs-3 fw-bold mx-2 w-50" text="Edit Profile" onClick={() => setIsEdit(true)} />
                )}
                <Button className="btn btn-danger mt-3 px-4 py-3 fs-3 fw-bold w-25" onClick={handleLogout} text="Logout" />
            </div>

            <div className="text-center">
                <Button className="btn btn-warning mt-3 px-4 py-3 fs-3 w-75 fw-bold" text="Your Orders" onClick={() => navigate('/orders')} />
            </div>

            <div className="text-center mb-3">
                {user.role === "super-admin" && (
                    <Link to="/admin/create-admin">
                        <Button className="btn btn-danger mt-3 px-4 py-3 fs-3 w-75 fw-bold" text="Create Admin" />
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Profile;