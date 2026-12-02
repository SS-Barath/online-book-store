import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { filterBooks, getAllBooks, searchBooks } from "../services/bookService";
import InputField from "../components/inputfield/InputField";
import Button from "../components/button/Button";
import "./Books.css";
import { addToCart } from "../services/cartService";
import { getAllCategories } from "../services/categoryService";
import { toast } from "react-toastify";

const Books = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [categories, setCategories] = useState([]);
    const category = new URLSearchParams(location.search).get("category") || "";

    useEffect(() => {
        let isActive = true;
        getAllCategories()
            .then((data) => {
                if (isActive) setCategories(data.categories);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
    }, []);

    useEffect(() => {
        let isActive = true;
        getAllBooks()
            .then((data) => {
                if (!isActive) return;
                setBooks(category
                    ? data.books.filter((book) => book.categoryId === Number(category))
                    : data.books);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
    }, [category]);

    const handleSearch = async () => {
        if (!search) {
            try {
                const data = await getAllBooks();
                setBooks(data.books);
            } catch (error) {
                console.error(error);
            }
            return;
        }

        try {
            const data = await searchBooks(search);
            setBooks(data.books);
        } catch (error) {
            console.error(error.message);
        }
    };

    const handleFilter = async () => {
        try {
            const filters = {};

            if (minPrice) filters.minPrice = minPrice;
            if (maxPrice) filters.maxPrice = maxPrice;
            if (category) filters.categoryId = category;

            const data = await filterBooks(filters);
            setBooks(data.books);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddToCart = async (bookId) => {
        const token = sessionStorage.getItem("token");

        if(!token){
            toast.warning("Please Login first");
            navigate("/login");
            return;
        }

        try {
            await addToCart(bookId, 1);
            toast.success("Book Added to Cart");
        } catch (error) {
            if (error.response?.status === 401) {
                toast.warning("Session expired. Please login again");
                navigate("/login");
            } else if (error.response?.status === 403) {
                toast.error("Access denied");
            } else {
                console.error(error);
            }
        }
    };

    return (
        <div className="container-fluid mt-5">
            <div className="row justify-content-center align-items-end mb-4 g-4">
                <div className="col-lg-3 col-md-6">
                    <InputField type="text" placeholder="Search Book..." className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>

                <div className="col-lg-2 col-md-6">
                    <Button className="btn btn-danger fw-bold w-50 h-50" text="Search" value={search} onClick={handleSearch} onChange={(e) => setSearch(e.target.value)} />
                </div>

                <div className="col-lg-2 col-md-6">
                    <InputField type="number" placeholder="Min Price" className="form-control" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
                </div>

                <div className="col-lg-2 col-md-6">
                    <InputField type="number" placeholder="Max Price" className="form-control" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
                </div>

                <div className="col-lg-3 col-md-6">
                    <select className="form-control" value={category} onChange={(e) => {
                        const selectedCategory = e.target.value;
                        navigate(selectedCategory ? `/books?category=${selectedCategory}` : "/books");
                    }}>
                        <option value="">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div className="col-lg-2 col-md-6">
                    <Button className="btn btn-outline-danger w-100 fw-bold " onClick={handleFilter} text="Apply" />
                </div>
            </div>

            <div className="row">
                {books.map((book) => (
                    <div className="col-lg-2 col-md-4 col-sm-6 mb-4" key={book.id}>
                        <div className="card book-card h-100 shadow">
                            <img src={book.image.startsWith("http") ? book.image : `http://localhost:4000${book.image}`} className="card-img-top" alt={book.title} />
                            <div className="card-body text-center">
                                <h5 className="fw-bold">{book.title}</h5>
                                <p className="text-muted">{book.author}</p>
                                <p className="fw-bold">₹{book.price}</p>
                                <p className={book.stock > 0 ? "text-success" : "text-danger"}> {book.stock > 0 ? `In Stock : ${book.stock}` : "Out of Stock"}</p>

                                <Button className="btn btn-outline-danger fw-bold w-100" disabled={book.stock === 0} text="Add to Cart" onClick={() => handleAddToCart(book.id)} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}


export default Books;