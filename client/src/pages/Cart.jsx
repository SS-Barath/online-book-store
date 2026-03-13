import { useEffect, useState } from "react";
import { getCartItem, removeCartItem } from "../service/cartService";
import Button from "../components/button/Button";
import InputField from "../components/inputfield/InputField";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../service/orderService";

const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);

    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [pincode, setPinCode] = useState("");
    const [phone, setPhone] = useState("");

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const data = await getCartItem();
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
        try {
            const data = {address, city, pincode, phone};
            await placeOrder(data);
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
                    <div className="text-center mt-3">
                        <h4> Total: ₹{totalPrice}</h4>
                    </div>

                    <h4 className="text-center mt-5 fs-3 fw-bold">Delivery Address</h4>

                    <InputField type="text" placeholder="Address" className="form-control mb-2 p-3 " value={address} onChange={(e) => setAddress(e.target.value)} />
                    <InputField type="text" placeholder="City" className="form-control mb-2 p-3" value={city} onChange={(e) => setCity(e.target.value)} />
                    <InputField type="text" placeholder="Pincode" className="form-control mb-2 p-3" value={pincode} onChange={(e) => setPinCode(e.target.value)} />
                    <InputField type="text" placeholder="Phone Number" className="form-control mb-2 p-3" value={phone} onChange={(e) => setPhone(e.target.value)} />

                    
                    <div className="text-center my-3">
                        <Button className="btn btn-outline-success fw-bold mt-2 p-3 w-25 fs-4 mb-3" text="Place Order" onClick={handlePlaceOrder} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;