import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { updateProfile, verifyCurrentPassword, updatePassword, getCurrentUser } from "../service/authService";
import { validateCurrentPassword, validateNewPassword } from "../helper/validateForm";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";
import "./Profile.css";
import { toast } from "react-toastify";

const Profile = () => {

    const [user, setUser] = useState(null);
    const [isEdit, setIsEdit] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "" });

    const password_state = {
        show: false,
        current: "",
        new: "",
        confirm: "",
        verified: false,
        isVerifying: false,
        isSaving: false,
        currentError: "",
        errors: {},
        showCurrent: false,
        showNew: false,
        showConfirm: false,
    };

    const [pwd, setPwd] = useState(password_state);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem("token");

            if(!token){
                navigate("/login");
                return;
            }

            try {
                const { user } = await getCurrentUser();
                setUser(user);
                setFormData({ name: user.name, email: user.email });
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
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const handleverifyCurrentPassword = async () => {
        const error = validateCurrentPassword(pwd.current);
        if (error) {
            setPwd((pass) => ({ ...pass, currentError: error }));
            return;
        }

        setPwd((pass) => ({ ...pass, isVerifying: true, currentError: "" }));
        try {
            await verifyCurrentPassword({ currentPassword: pwd.current });
            setPwd((pass) => ({ ...pass, verified: true, isVerifying: false }));
        } catch (error) {
            setPwd((pass) => ({ ...pass, isVerifying: false, currentError: error?.response?.data?.message || "Incorrect password. Please try again." }));
        }
    };

    const handleUpdatePassword = async () => {
        const errors = validateNewPassword(pwd.new, pwd.confirm);

        if (Object.keys(errors).length > 0) {
            setPwd((pass) => ({ ...pass, errors }));
            return;
        }

        setPwd((pass) => ({ ...pass, isSaving: true }));
        try {
            await updatePassword({ currentPassword: pwd.current, newPassword: pwd.new });
            toast.success("Password Updated Successfully!");
            setPwd(password_state);
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update password.");
            setPwd((pass) => ({ ...pass, isSaving: false }));
        }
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
                                        <span className={`badge ${user.role === "super-admin" ? "bg-warning text-dark" : "bg-primary"}`}>
                                            {user.role === "super-admin" ? "⭐ Super Admin" : "🔑 Admin"}
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Password Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-3">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className="profile-label mb-0 d-block text-uppercase">Password</div>
                                        <p className="mb-0 fw-medium text-muted" style={{ fontSize: "0.9rem" }}>
                                            {pwd.show ? "Update your password below" : "••••••••"}
                                        </p>
                                    </div>

                                    <Button className={`btn btn-sm fw-semibold ${pwd.show ? "btn-outline-secondary" : "btn-outline-primary"}`} onClick={() => setPwd(pwd.show ? password_state : { ...password_state, show: true })} text={pwd.show ? "✕ Cancel" : "🔒 Change"} />
                                </div>

                                {/* Verify Current Password */}
                                {pwd.show && (
                                    <div className="mt-3">
                                        <label className="profile-label d-block text-uppercase">Current Password</label>
                                        <div className="d-flex gap-2 pass-label">
                                            <div className="pwd-wrapper flex-grow-1 position-relative">
                                                <InputField
                                                    type={pwd.showCurrent ? "text" : "password"}
                                                    className={`form-control ${pwd.errors.confirmPassword ? "is-valid" : ""}`}
                                                    placeholder="Enter current password"
                                                    value={pwd.current}
                                                    disabled={pwd.verified}
                                                    onChange={(e) => setPwd((pass) => ({ ...pass, current: e.target.value, currentError: "" }
                                                    ))} />

                                                <Button className="pwd-eye border-0 cursor-pointer bg-transparent position-absolute p-0 lh-1" type="button" onClick={() => setPwd((pass) => ({ ...pass, showCurrent: !pass.showCurrent }))} text={pwd.showCurrent ? "🙈" : "👁"} />
                                            </div>

                                            {!pwd.verified && (
                                                <Button
                                                    className="btn btn-outline-primary fw-semibold text-nowrap h-25 verify-button"
                                                    style={{ minWidth: 80 }}
                                                    onClick={handleverifyCurrentPassword}
                                                    disabled={pwd.isVerifying}
                                                    text={pwd.isVerifying ? <span className="spinner-border spinner-border-sm" /> : "Verify"} />
                                            )}
                                        </div>

                                        {pwd.currentError && <div className="invalid-feedback d-block mt-1">⚠ {pwd.currentError} </div>}
                                        {pwd.verified && <div className="valid-feedback d-block mt-1">✓ Password Verified </div>}
                                    </div>
                                )}

                                {/* New Password */}
                                {pwd.verified && (
                                    <div className="mt-3 password-new-section">
                                        <div className="mb-3">
                                            <label className="profile-label d-block text-uppercase">New Password</label>
                                            <div className="pwd-wrapper position-relative">
                                                <InputField
                                                    type={pwd.showNew ? "text" : "password"}
                                                    className={`form-control ${pwd.errors.newPassword ? "is-invalid" : ""}`}
                                                    placeholder="Enter new password"
                                                    value={pwd.new}
                                                    onChange={(e) => setPwd((pass) => ({ ...pass, new: e.target.value, errors: { ...pass.errors, newPassword: "" } }))}
                                                />
                                                <Button className="pwd-eye border-0 cursor-pointer bg-transparent position-absolute p-0 lh-1" type="button" onClick={() => setPwd((pass) => ({ ...pass, showNew: !pass.showNew }))} text={pwd.showNew ? "🙈" : "👁"} />
                                            </div>

                                            {pwd.errors.newPassword && <div className="text-danger mt-1">{pwd.errors.newPassword}</div>}
                                        </div>

                                        <div className="mb-3">
                                            <label className="profile-label d-block text-uppercase">Confirm New Password</label>
                                            <div className="pwd-wrapper position-relative">
                                                <InputField
                                                    type={pwd.showConfirm ? "text" : "password"}
                                                    className={`form-control ${pwd.errors.confirmPassword ? "is-invalid" : ""} ${pwd.confirm && pwd.new === pwd.confirm ? "is-valid" : ""}`}
                                                    placeholder="Re-enter new password"
                                                    value={pwd.confirm}
                                                    onChange={(e) => setPwd((pass) => ({ ...pass, confirm: e.target.value, errors: { ...pass.errors, confirmPassword: "" } }))}
                                                />
                                                <Button className="pwd-eye border-0 cursor-pointer bg-transparent position-absolute p-0 lh-1" type="button" onClick={() => setPwd((pass) => ({ ...pass, showConfirm: !pass.showConfirm }))} text={pwd.showConfirm ? "🙈" : "👁"} />
                                            </div>

                                            {pwd.errors.confirmPassword && <div className="text-danger mt-1">{pwd.errors.confirmPassword}</div>}
                                        </div>

                                        <Button
                                            className="btn btn-success w-100 fw-semibold"
                                            onClick={handleUpdatePassword}
                                            disabled={pwd.isSaving}
                                            text={pwd.isSaving ? "Saving..." : "✓ Update Password"}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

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