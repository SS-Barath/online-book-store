import { useEffect, useState } from "react";
import { getCartItem, removeCartItem } from "../service/cartService";
import Button from "../components/button/Button";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../service/orderService";

const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const data = await getCartItem();
            console.log(data.cart);
            setCartItems(data.cart);
        } catch (error) {
            console.error(error);
        }
    };

    const handleRemove = async (id) => {
        await removeCartItem(id);
        fetchCart();
    };

    const totalPrice = cartItems.reduce((sum, item) => sum + item.quantity * item.Book.price, 0);

    const handlePlaceOrder = async () => {
        console.log("Place Order clicked");

        try {
            await placeOrder();
            alert("Order Placed Successfully! Check your mail.");
            navigate("/orders");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Your Cart</h2>

            {cartItems.length === 0 ? (
                <p className="text-center">Cart is empty</p>
            ) : (
                <div className="row">
                    {cartItems.map((item) => (
                        <div className="col-md-12 mb-3" key={item.id}>
                            <div className="card p-3 d-flex flex-row align-items-center">
                                <img src={item?.Book?.image?.startsWith("http") ? item.Book.image : `http://localhost:4000${item?.Book?.image}`} alt={item?.Book?.title} style={{ width: "80px", marginRight: "20px" }} />

                                <div className="flex-grow-1">
                                    <h5>{item.Book.title}</h5>
                                    <p className="text-muted">₹ {item.Book.price}</p>
                                    <p> Quantity: {item.quantity} </p>
                                </div>

                                <Button className="btn btn-outline-danger" text="Remove" onClick={() => handleRemove(item.id)} />
                            </div>
                        </div>
                    ))}
                    <div className="text-end mt-3">
                        <h4> Total: ₹{totalPrice}</h4>

                        <Button className="btn btn-outline-success fw-bold mt-2" text="Place Order" onClick={handlePlaceOrder} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;