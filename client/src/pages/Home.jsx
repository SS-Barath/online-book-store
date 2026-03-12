import { Link, useNavigate } from "react-router-dom";
import "./Home.css";
import Button from "../components/button/Button";
import Footer from "../components/footer/Footer";

const Home = () => {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    const token = localStorage.getItem("token");

    if(!token) {
      navigate("/login");
      return;
    }

    console.log("Add to cart clicked")
  }

  const handleCategory = (category) => {
    navigate(`/books?category=${category}`);
  }

  return (
    <>
      <div className="container mt-5">
        <div className="row align-items-center">

          <div className="col-lg-6 col-md-12 text-center text-lg-start">
            <h1 className="fw-bold">Welcome to the Online Book Store</h1>

            <p className="mt-3 text-muted fs-5 text-center">
              Discover thousand of books from different categories.
              Find your next favourite book today.
            </p>

            <Link to="/books" className="btn btn-outline-danger mt-3 p-3 fs-4 fw-bold rounded-3 w-75 d-block mx-auto">Browse Books</Link>

          </div>

          <div className="col-lg-6 col-md-12 text-center mt-4 mt-lg-0">
            <img
              src="https://m.media-amazon.com/images/I/61ffoCmvD7L._AC_UF1000,1000_QL80_.jpg"
              alt="books"
              className="hero-section-img"
            />
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <h2 className="text-center mb-4 text-dark fw-bold">Featured Books</h2>
        <div className="row justify-content-center">

          <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
            <div className="card h-100 border-darker p-3 shadow">

              <img src="https://m.media-amazon.com/images/I/913padSawdL._SY342_.jpg" className="card-img-top" alt="book" />

              <div className="card-body text-center">
                <h5 className="card-title">Dune</h5>
                <p className="text-muted">Frank Herbert</p>
                <p className="fw-bold">₹250</p>

                <Button className="btn btn-outline-primary w-100 fw-bold" text="Add to Cart" onClick={handleAddToCart}/>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
            <div className="card h-100 border-darker p-3 shadow">

              <img src="https://m.media-amazon.com/images/I/617lxveUjYL._SY342_.jpg" className="card-img-top" alt="book" />

              <div className="card-body text-center">
                <h5 className="card-title">The Alchemist</h5>
                <p className="text-muted">Paulo Coelho</p>
                <p className="fw-bold">₹280</p>

                <Button className="btn btn-outline-primary w-100 fw-bold" text="Add to Cart" />
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
            <div className="card h-100 border-darker p-3 shadow">

              <img src="https://m.media-amazon.com/images/I/71RoGB0yKOL._SY342_.jpg" className="card-img-top" alt="book" />

              <div className="card-body text-center">
                <h5 className="card-title">Ender's Game</h5>
                <p className="text-muted">Orson Scott Card</p>
                <p className="fw-bold">₹400</p>

                <Button className="btn btn-outline-primary w-100 fw-bold" text="Add to Cart" />
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
            <div className="card h-100 border-darker p-3 shadow">

              <img src="https://m.media-amazon.com/images/I/81zlHaEBHaS._SY342_.jpg" className="card-img-top" alt="book" />

              <div className="card-body text-center">
                <h5 className="card-title">Hunger Games</h5>
                <p className="text-muted">Suzanne Collins</p>
                <p className="fw-bold">₹180</p>

                <Button className="btn btn-outline-primary w-100 fw-bold" text="Add to Cart" />
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="container mt-5">
        <h2 className="text-center mb-4 fw-bold">Browse by Category</h2>

        <div className="row text-center">
          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100" onClick={() => handleCategory("Fiction")} style={{cursor: "pointer"}}>
              <h5 className="text-dark fw-bold fs-4">Fiction</h5>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100" onClick={() => handleCategory("Self-Help")} style={{cursor: "pointer"}}>
              <h5 className="text-dark fw-bold fs-4">Self-Help</h5>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100" onClick={() => handleCategory("Technology")} style={{cursor: "pointer"}}>
              <h5 className="text-dark fw-bold fs-4">Technology</h5>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100" onClick={() => handleCategory("Business")} style={{cursor: "pointer"}}>
              <h5 className="text-dark fw-bold fs-4">Business</h5>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;