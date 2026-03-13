import { useState, useEffect } from "react";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem("user");

        if(userData && userData !== 'undefined'){
            const parsedUser = JSON.parse(userData);
            setUser(parsedUser);
        }
    }, []);

    if(!user){
        return <p className="text-center mt-5 fw-bold fs-3">No user data found</p>;
    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">My Profile</h2>

            <div className="card shadow p-4 fs-4">

                <div className="mb-3">
                    <strong> Name: </strong> {user.name}
                </div>

                <div className="mb-3">
                    <strong> Email ID: </strong> {user.email}
                </div>

                <div className="mb-3">
                    <strong> Role: </strong> {user.role}
                </div>
            </div>

            <div className="text-center my-4">
                <Button className="btn btn-danger mt-3 px-4 py-3 fs-3 fw-bold" onClick={handleLogout} text="Logout" />
            </div>
        </div>
        
    );
};

export default Profile;