import { getCurrentUser, loginUser } from "../services/authService";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";
import { validateSignin } from "../helper/validateForm";
import "./Login.css";

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateSignin(formData);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setLoading(true);

        try {
            const response = await loginUser(formData);

            sessionStorage.setItem("token", response.data.token);
            const currentUser = await getCurrentUser();
            sessionStorage.setItem("user", JSON.stringify(currentUser.user));

            if (currentUser.user.mustChangePassword) {
                navigate('/profile?mustChangePassword=true');
                return;
            }

            window.dispatchEvent(new Event("userChanged"));
            if (currentUser.user.role === "admin") {
                navigate('/admin/dashboard');
            } else {
                navigate("/");
            }
        } catch (error) {
            const message = error?.response?.data?.message || "Invalid email or password";

            if (message === "Invalid email") {
                setErrors({ email: "Account not found. Please create an account." });
            } else if (message === "Invalid password") {
                setErrors({ password: message });
            } else {
                setErrors({ submit: message });
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-end  align-items-center vh-100 image-background overflow-hidden">
            <div className="row w-50 justify-content-center">
                <div className="col-lg-5 col-md-7 col-sm-10">
                    <h2 className="text-center fw-bold mb-4 text-white">Login</h2>
                    {errors.submit && (<div className="alert alert-danger py-2">{errors.submit}</div>)}


                    <form onSubmit={handleSubmit}>
                        <div className="mb-3 fw-bold text-white">
                            <InputField label="Email" name="email" type="email" placeholder="Enter your email" className="mt-2 form-control custom-input border border-secondary text-white mb-3" value={formData.email} onChange={handleChange} />
                            {errors.email && (<small className="text-danger"> {errors.email} </small>)}
                        </div>

                        <div className="mb-3 fw-bold text-white">
                            <InputField label="Password" name="password" type="password" placeholder="Enter your password" className="mt-2 form-control custom-input border border-secondary text-white mb-3" value={formData.password} onChange={handleChange} />
                            {errors.password && (<small className="text-danger"> {errors.password} </small>)}
                        </div>

                        <Button type="submit" className="btn btn-outline-primary fw-bold w-100 mt-2 fs-4 p-2" text={loading ? "Logging in..." : "Login"} disabled={loading} />
                    </form>
                    <p className="text-center mt-3 text-white fw-bold">Don't have an account? {" "} <Link to="/register">Register</Link></p>
                </div>
            </div>
        </div>
    )
};

export default Login;