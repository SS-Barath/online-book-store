import { Navigate } from "react-router-dom";
import Unauthorized from "../../pages/Unauthorized";

const AdminRoute = ({ children, allowedRoles }) => {
    const token = sessionStorage.getItem("token");
    const user = JSON.parse(sessionStorage.getItem("user"));

    if (!token) {
        return <Navigate to = "/login" />;
    }

    if(!allowedRoles || !allowedRoles.includes(user?.role)){
        return <Unauthorized/>
    }

    return children;
};

export default AdminRoute;