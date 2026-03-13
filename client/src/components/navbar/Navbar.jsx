import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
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

            <li className="nav-item">
              <Link className="nav-link fw-semibold text-navbar fs-4 mx-2 link-light" to="/profile">Profile</Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;