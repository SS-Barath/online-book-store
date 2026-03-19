import { Link, useNavigate } from "react-router-dom";
import "./Home.css";
import Button from "../components/button/Button";
import Footer from "../components/footer/Footer";
import { addToCart } from "../service/cartService";
import { getAllBooks } from "../service/bookService";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const Home = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const data = await getAllBooks();
      setBooks(data.books);
    }catch(error){
      console.error(error);
    }
  };

  const handleAddToCart = async (bookId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.warning("Please Login First!");
      navigate("/login");
      return;
    }

    try {
      await addToCart(bookId, 1);
      toast.success("Book added to cart");
      navigate("/books");
    } catch (error) {
      console.error(error);
    }
  };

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
            <img src="https://m.media-amazon.com/images/I/61ffoCmvD7L._AC_UF1000,1000_QL80_.jpg" alt="books" className="hero-section-img" />
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <h2 className="text-center mb-4 text-dark fw-bold">Featured Books</h2>
        <div className="row justify-content-center">

          {books.slice(0, 4).map((book) => (
            <div className="col-lg-3 col-md-6 col-sm-12 mb-4" key={book.id}>
              <div className="card h-100 border-darker p-3 shadow">

                <img src={book?.image?.startsWith("http") ? book.image : `http://localhost:4000${book.image}`} className="card-img-top" alt={book.title} style={{ height: "250px", objectFit: "cover" }} />

                <div className="card-body text-center">
                  <h5 className="card-title">{book.title}</h5>

                  <p className="text-muted">{book.author}</p>

                  <p className="fw-bold">₹{book.price}</p>

                  <Button className="btn btn-outline-primary w-100 fw-bold" text="Add to Cart" onClick={() => handleAddToCart(book.id)} />
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

      <div className="container mt-5">
        <h2 className="text-center mb-4 fw-bold">Browse by Category</h2>

        <div className="row text-center">
          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100 bg-primary">
              <h5 className="text-white fw-bold fs-3">Fiction</h5>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100 bg-warning">
              <h5 className="fw-bold fs-3">Self-Help</h5>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100 bg-danger">
              <h5 className="text-white fw-bold fs-3">Technology</h5>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-6 mb-3">
            <div className="card p-3 shadow-sm h-100 bg-success">
              <h5 className="text-white fw-bold fs-3">Fantasy</h5>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;