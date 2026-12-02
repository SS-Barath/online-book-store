import { getCurrentUser, registerUser } from "../services/authService";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { validateRegister } from "../helper/validateForm";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";
import "./Login.css"

const Register = () => {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });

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

            const response = await registerUser(formData);

            sessionStorage.setItem("token", response.data.token);

            const currentUser = await getCurrentUser();
            sessionStorage.setItem("user", JSON.stringify(currentUser.user));

            window.dispatchEvent(new Event("userChanged"));

            navigate("/books");
        } catch (error) {
            const message = error.response?.data?.message || "Registration Failed";
            setErrors({ submit: message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-end align-items-center vh-100 overflow-hidden image-background">
            <div className="row w-50 justify-content-center">

                <div className="col-lg-5 col-md-7 col-sm-10 text-white">
                    <h2 className="text-center fw-bold mb-4">Register</h2>

                    {errors.submit && (<div className="alert alert-danger py-2"> {errors.submit}</div>)}
                    <form onSubmit={handleSubmit}>

                        <div className="mb-3 fw-bold">
                            <InputField label="Name" name="name" type="text" placeholder="Enter your name" className="mt-2 form-control custom-input border border-secondary text-white mb-3" value={formData.name} onChange={handleChange} />
                            {errors.name && (<small className="text-danger">{errors.name}</small>)}
                        </div>

                        <div className="mb-3 fw-bold">
                            <InputField label="Email" name="email" type="email" placeholder="Enter your email" className="mt-2 form-control custom-input border border-secondary text-white mb-3" value={formData.email} onChange={handleChange} />
                            {errors.email && (<small className="text-danger">{errors.email}</small>)}
                        </div>

                        <div className="mb-3 fw-bold">
                            <InputField label="Password" name="password" type="password" placeholder="Enter password" className="mt-2 form-control custom-input border border-secondary text-white mb-3" value={formData.password} onChange={handleChange} />
                            {errors.password && (<small className="text-danger">{errors.password}</small>)}
                        </div>

                        <div className="mb-3 fw-bold">
                            <InputField label="Confirm Password" name="confirmPassword" type="password" placeholder="Confirm password" className="mt-2 form-control custom-input border border-secondary text-white mb-3" value={formData.confirmPassword} onChange={handleChange} />
                            {errors.confirmPassword && (<small className="text-danger">{errors.confirmPassword}</small>)}
                        </div>

                        <Button text={loading ? "Registering..." : "Register"} type="submit" className="btn btn-outline-primary fw-bold w-100 mt-2 p-2 fs-3" disabled={loading} />
                    </form>

                    <p className="text-center mt-3 fw-bold">
                        Already have an account?{" "} <Link to="/login">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;