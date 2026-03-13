const Footer = () => {
    return (
        <footer className="bg-dark text-light mt-5 py-4">
            <div className="container">
                <div className="row">

                    <div className="col-lg-4 col-md-6 mb-3">
                        <h5 className="fw-bold">BookStore</h5>
                        <p className="text-white">
                            Your one-stop destination to cover and buy amazing books from various categories.
                        </p>
                    </div>

                    <div className="col-lg-4 col-md-6">
                        <h5 className="fw-bold">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/" className="text-light text-decoration-none">• Home</a></li>
                            <li><a href="/books" className="text-light text-decoration-none">• Books</a></li>
                            <li><a href="/carts" className="text-light text-decoration-none">• Carts</a></li>
                            <li><a href="/login" className="text-light text-decoration-none">• Login</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-4 col-md-12 mb-3">
                        <h5 className="fw-bold">Contact</h5>
                        <p className="mb-1 text-white">Email: support@bookstore.com</p>
                        <p className="">Phone: +91 98765 43210</p>
                    </div>
                </div>

                <hr />

                <div className="text-center">
                    <p className="mb-0">
                        © {new Date().getFullYear()} BookStore. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
