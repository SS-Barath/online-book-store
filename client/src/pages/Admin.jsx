import { createAdmin } from "../service/adminService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";
import { validateRegister } from "../helper/validateForm";
import { toast } from "react-toastify";

const Admin = () => {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmpassword: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateRegister(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length !== 0) return;

        try {
            setLoading(true);

            await createAdmin({
                name:formData.name,
                email:formData.email,
                password:formData.password,            
            });
            console.log(formData);
            console.log(validationErrors);

            toast.success("Admin created successfully!");

            navigate("/admin/dashboard");

        } catch (error) {
            const message = error.response?.data?.message || "Creation Failed";
            setErrors({ submit: message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <h3 className="text-center mb-4 fw-bold">Create Admin</h3>

            <form onSubmit={handleSubmit} className="w-50 mx-auto">
                <div className="fw-bold mb-3 ">
                    <InputField label="Name" name="name" value={formData.name} onChange={handleChange} />
                    {errors.name && (<small className="text-danger">{errors.name}</small>)}
                </div>
                <div className="fw-bold mb-3">
                    <InputField label="Email" name="email" value={formData.email} onChange={handleChange} />
                    {errors.email && (<small className="text-danger">{errors.email}</small>)}
                </div>
                <div className="fw-bold mb-3">
                    <InputField label="Password" type="password" name="password" value={formData.password} onChange={handleChange} />
                    {errors.password && (<small className="text-danger">{errors.password}</small>)}
                </div>
                <div className="fw-bold mb-3">
                    <InputField label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
                    {errors.confirmPassword && (<small className="text-danger">{errors.confirmPassword}</small>)}
                </div>

                <div className="mt-3">
                    <Button text={loading ? "Creating..." : "Create Admin"} type="submit" className="btn btn-danger w-100 mt-3" />
                </div>
            </form>
        </div>
    )
};

export default Admin;