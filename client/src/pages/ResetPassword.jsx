import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import { resetPassword } from "../services/adminService";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";

const ResetPassword = () => {
    const navigate = useNavigate();
    const { token } = useParams();

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleResetPassword = async () => {
        if(!newPassword || !confirmPassword) {
            return toast.error("All fields required");
        }

        if(newPassword !== confirmPassword){
            return toast.error("Passwords do not match");
        }
        try {
            setLoading(true);
            await resetPassword(token, newPassword);
            toast.success("Password Updated Successfully");
            navigate("/login");
        } catch (error) {
            console.error(error);
            toast.error(error?.response?.data?.message || "Reset Failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center align-items-center">
                <div className="col-lg-5 col-md-7 col-sm-10">
                    <div className="card p-3">
                        <h2 className="text-center fw-bold">Reset Password</h2>

                        <div className="mb-3 fw-bold mt-3">
                            <InputField label="New Password" type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                        </div>

                         <div className="mb-3 fw-bold mt-2">
                            <InputField label="Confirm Password" type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                        </div>

                        <Button className="btn btn-success w-100 fw-bold mt-2" onClick={handleResetPassword} disabled={loading} text={loading ? "Resetting..." : "Reset Password"} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;