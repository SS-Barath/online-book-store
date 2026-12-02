import "./Footer.css";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        {label: "Home", href: "/"},
        {label: "Books", href:"/books"},
        {label: "Carts", href:"/carts"},
        {label: "Login", href: "/login"},
    ];

    return (
        <footer className="bg-dark text-secondary pt-5 pb-3">
            <div className="container">
                <div className="row g-4">

                    <div className="col-lg-4 col-md-12">
                        <h5 className="fw-bold">📚 BookStore</h5>
                        <p className="small" style={{minWidth: 260}}>
                            Your one-stop destination to cover and buy amazing books from various categories.
                        </p>
                    </div>

                    <div className="col-lg-4 col-md-6">
                        <h5 className="text-uppercase text-warning fw-semibold mb-3 small">Quick Links</h5>
                        <ul className="list-unstyled">
                            {quickLinks.map((link) => (
                                <li key={link.label} className="mb-2">
                                    <a href={link.href} className="text-secondary text-decoration-none footer-link">
                                      › {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-lg-4 col-md-6 mb-3">
                        <h5 className="text-uppercase text-warning fw-semibold mb-3 small">Contact Us</h5>
                        <ul className="list-unstyled mb-0 small">
                            <li className="d-flex align-items-start gap-2 mb-2">
                                <span className="text-warning mt-1">✉</span>
                                <span>support@bookstore.com</span>
                            </li>
                            <li className="d-flex align-items-start gap-2 mb-2">
                                <span className="text-warning mt-1">📞</span>
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="d-flex align-items-start gap-2">
                                <span className="text-warning mt-1">📍</span>
                                <span>Madurai, Tamil Nadu, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <hr className="footer-divider mt-4 mb-3 bg-white border border-darker"/>

                <div className="text-center small text-secondary">
                    <span>© {currentYear} BookStore. All rights reserved</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
