import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { updateProfile, getCurrentUser } from "../service/authService";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";
import "./Profile.css";
import { toast } from "react-toastify";
import PasswordCard from "../components/passwordcard/PasswordCard";

const Profile = () => {

    const [user, setUser] = useState(null);
    const [isEdit, setIsEdit] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "" });
    const [showPasswordCard, setShowPasswordCard] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            const token = sessionStorage.getItem("token");
            if(!token && !resetToken){
                navigate("/login");
                return;
            }

            try {
                const { user } = await getCurrentUser();
                setUser(user);
                setFormData({ name: user.name, email: user.email });

                if(user.mustChangePassword){
                    toast.info("Reset your password using temporary password");
                    setShowPasswordCard(true);
                }
            } catch (error) {
                console.error(error);
                navigate("/login");
            }
        };

        fetchUser();
    }, []);

    if (!user) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <p className="text-muted fs-5">No users data found</p>
            </div>
        );
    }

    const getInititals = (name) =>
        name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "?";


    const handleSave = async () => {
        try {
            const response = await updateProfile(formData);
            const updatedUser = response.user;
            setUser(updatedUser);
            toast.success("Profile Updated Successfully!");
            setIsEdit(false);
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        window.dispatchEvent(new Event("userChanged"));
        navigate("/login");
    };

    return (
        <div className="profile-page">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-sm-10 col-md-7 col-lg-5">

                        {/* Avatar and Name */}
                        <div className="text-center mb-4">
                            <div className="profile-avatar text-white mx-auto mb-3 d-flex align-items-center justify-content-center">{getInititals(user.name)}</div>
                            <h5 className="fw-bold mb-0">{user.name}</h5>
                            <small className="text-muted">{user.email}</small>
                        </div>

                        {/* Information Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-3">
                            <div className="card-body p-4">
                                <div className="mb-2">
                                    <label className="profile-label d-block text-uppercase">Full Name</label>
                                    {isEdit ? <InputField type="text" name="name" className="form-control" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                        : <p className="mb-0 fw-medium">{user.name}</p>}
                                </div>

                                <hr className="my-2" />
                                <div className="mb-2">
                                    <label className="profile-label d-block text-uppercase">Email Address</label>
                                    {isEdit ? <InputField type="email" name="email" className="form-control" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                                        : <p className="mb-0 fw-medium">{user.email}</p>}
                                </div>

                                {(user.role === "admin" || user.role === "super-admin") && (
                                    <>
                                        <hr className="my-2" />
                                        <div className="profile-label d-block text-uppercase">Role</div>
                                        <span className={`badge ${user.role === "super-admin" ? "bg-dark text-warning p-2" : "bg-primary"}`}>
                                            {user.role === "super-admin" ? "⭐ Super Admin" : "🔑 Admin"}
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Password Card */}

                        <PasswordCard />
                       
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4 d-flex flex-column gap-2">
                                {isEdit ? (
                                    <div className="d-flex gap-2">
                                        <Button className="btn btn-success w-100 fw-semibold" onClick={handleSave} text="Save Changes" />

                                        <Button className="btn btn-outline-secondary w-100" onClick={() => setIsEdit(false)} text="Cancel" />
                                    </div>
                                ) : (
                                    <Button className="btn btn-primary w-100 fw-semibold" onClick={() => setIsEdit(true)} text="✎ Edit Profile" />
                                )}
                                <Button className="btn btn-outline-warning w-100 fw-semibold" onClick={() => navigate("/orders")} text="📦 Your Orders" />
                                {user.role === "super-admin" && (
                                    <Link to="/admin/create-admin" className="btn btn-outline-primary w-100 fw-semibold">+ Create Admin</Link>
                                )}
                                <hr className="my-1" />
                                <Button className="btn btn-outline-danger w-100 fw-semibold" onClick={handleLogout} text="← Logout" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;