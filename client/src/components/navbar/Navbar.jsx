import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import { useState, useEffect } from "react";

const Navbar = () => {

  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    if(!token || !storedUser){
      setUser(null);
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);

      if(parsedUser && parsedUser.role) {
        setUser(parsedUser);
      }else{
        setUser(null);
      }
    }catch{
      setUser(null);
    }
  }, [location]);
   
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-lg p-3">
      <div className="container-fluid">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          📚 BookStore
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-2">

            <li className="nav-item">
              <Link className="nav-link fw-semibold text-navbar fs-4 mx-2 link-light" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold text-navbar fs-4 mx-2 link-light" to="/books">Books</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold text-navbar fs-4 mx-2 link-light" to="/cart">Cart</Link>
            </li>

            {!user && (
              <>
                <li className="nav-item">
                  <Link className="btn btn-light btn-sm login-button px-3 fw-semibold fs-4 mx-2 rounded-3" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="btn btn-outline-light btn-sm px-3 fw-semibold fs-4 mx-2 rounded-3" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}

            {user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-semibold text-navbar fs-4 mx-2 link-light" to="/profile">Profile</Link>
                </li>
              </>
            )}

            {(user?.role === "admin" || user?.role === "super-admin") && (
              <li className="nav-item">
                <Link className="nav-link fw-semibold text-navbar fs-4 mx-2 link-light" to="/admin/dashboard">Dashboard</Link>
              </li>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;