import { Link, useNavigate } from "react-router-dom";
import "./Home.css";
import Button from "../components/button/Button";
import Footer from "../components/footer/Footer";
import { addToCart } from "../services/cartService";
import { getAllBooks } from "../services/bookService";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getAllCategories } from "../services/categoryService";

const Home = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let isActive = true;
    getAllBooks()
      .then((data) => {
        if (isActive) setBooks(data.books);
      })
      .catch((error) => console.error(error));
    getAllCategories()
      .then((data) => {
        if (isActive) setCategories(data.categories);
      })
      .catch((error) => console.error("Error fetching categories: ", error));

    return () => {
      isActive = false;
    };
  }, []);

  const navigateToBookCategory = (categoryId) => {
    navigate(`/books?category=${categoryId}`);
  }

  const handleAddToCart = async (bookId) => {
    const token = sessionStorage.getItem("token");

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

  const categoryImages = {
    Technology: "/assets/categories-05.jpg",
    Business: "/assets/categories-06.jpg",
    Philosophy: "/assets/categories-07.jpg",
    "Sci-Fi": "/assets/categories-01.jpg",
    History: "/assets/categories-03.jpg",
  };

  return (
    <>
      <section className="hero text-white pt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 text-center text-lg-start">
              <h2 className="text-uppercase align fw-bold text-start text-dark">Welcome to Book Store</h2>
              <p className="mt-3 lead text-start">
                Discover thousands of books across diverse categories and explore a world of knowledge, stories, and ideas. Find your next favorite book today and enjoy a seamless reading experience tailored just for you.
              </p>
              <form className="d-flex gap-2 mt-3 position-realtive">
                <Link to="/books" className="btn btn-outline-warning mt-2 p-3 fs-4 fw-bold rounded-3 w-75 d-block mx-auto">Browse Books</Link>
              </form>
            </div>

            <div className="col-lg-4 offset-lg-2 mt-2 mt-lg-0">
              <div className="position-relative">
                <img src="/assets/img3.png" className="w-100 hero-section-img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container trending-section mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="text-danger fw-bold">Feature Books</h2>
          </div>
          <a href="/books" className="btn btn-outline-primary rounded-pill fw-bold">View All</a>
        </div>

        <div className="row g-5 mb-5">
          {books.slice(0, 4).map((book) => (
            <div className="col-lg-3 col-md-6" key={book.id}>
              <div className="card h-100 shadow-lg border-0 rounded-4 position-relative">
                <img src={book.image?.startsWith("http") ? book.image : `http://localhost:4000${book.image}`}
                  className="card-img-top rounded-top-4 feature-img"
                  alt={book.title}
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">{book.author}</small>
                    <span className="badge bg-danger p-2 fs-5 text-dark"> {book.price}</span>
                  </div>
                  <h5 className="card-title fw-bold">{book.title}</h5>
                </div>

                <div className="card-footer bg-transparent border-0 text-center">
                  <Button className="btn btn-outline-primary w-100 fw-bold mb-2"
                    text="Add to Cart"
                    onClick={() => handleAddToCart(book.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container categories-section mt-5">
        <div className="text-center mb-4">
          <h4 className="text-primary fw-bold">Categories</h4>
          <h2 className="fw-bold">Top Categories</h2>
        </div>

        <div className="row row-cols-2 row-cols-sm-3 row-col-md-4 row-cols-lg-5 g-4 justify-content-center">
          {categories.slice(5,10).map((cat) => (
            <div className="col" key={cat.id}>
              <div className="category-card" onClick={() => navigateToBookCategory(cat.id)}>
                <div className="category-img">
                  <img src={categoryImages[cat.name]} className="img-fluid" />
                </div>
                <h5 className="mt-3 fs-5 fw-bold">{cat.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;