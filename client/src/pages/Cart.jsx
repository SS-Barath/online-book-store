import { useEffect, useState } from "react";
import { getCartItem, removeCartItem, updateCartItem } from "../services/cartService";
import Button from "../components/button/Button";
import InputField from "../components/inputfield/InputField";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../services/orderService";
import { validateAddress } from "../helper/validateForm";
import { toast } from "react-toastify";

const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);

    const [errors, setErrors] = useState({});
    const [deliveryData, setDeliveryData] = useState({ address: "", city: "", pincode: "", phone: "" });
    const [paymentMethod, setPaymentMethod] = useState("");
    const [paymentError, setPaymentError] = useState("");

    useEffect(() => {
        let isActive = true;
        getCartItem()
            .then((data) => {
                if (isActive) setCartItems(data.cart);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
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

    const handleQuantityChange = async (item, type) => {
        try {
            if (type === "increaseQty") {
                await updateCartItem(item.id, item.quantity + 1);
            } else if (type === "decreaseQty") {
                if (item.quantity > 1) {
                    await updateCartItem(item.id, item.quantity -1);
                } else {
                    await removeCartItem(item.id);
                }
            }

            fetchCart();
        } catch (error) {
            console.error("Cart Update Error: ", error);
            toast.error("Failed to update quantity.");
        }
    };

    const handlePlaceOrder = async () => {
        try {
            await placeOrder(deliveryData);
            setCartItems([]);
            toast.success("Order Placed Successfully! Check your mail.");
            navigate("/orders");
        } catch (error) {
            console.error("Order Error: ", error);
            toast.error(error?.response?.data?.message || "Failed to place order.");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setDeliveryData({ ...deliveryData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateAddress(deliveryData);
        setErrors(validationErrors);

        if (!paymentMethod) {
            setPaymentError("Please select payment option");
        }

        if (Object.keys(validationErrors).length !== 0 || !paymentMethod) return;

        handlePlaceOrder();
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 fw-bold">Your Cart</h2>

            {cartItems.length === 0 ? (
                <p className="text-center fw-bold">Cart is empty</p>
            ) : (
                <div className="row">
                    {cartItems.map((item) => (
                        <div className="col-md-12 mb-3" key={item.id}>
                            <div className="card p-3 d-flex flex-row align-items-center">
                                <img src={item?.Book?.image?.startsWith("http") ? item.Book.image : `http://localhost:4000${item?.Book?.image}`} alt={item?.Book?.title} style={{ width: "80px", marginRight: "20px" }} />

                                <div className="flex-grow-1">
                                    <h5>{item.Book.title}</h5>
                                    <p className="text-muted">₹ {item.Book.price}</p>
                                    <div className="d-flex align-items-center gap-2">
                                        <span>Qty: </span>

                                        <Button className="btn btn-outline-warning btn-sm" text="➖" disabled={item.quantity === 1} onClick={() => handleQuantityChange(item, "decreaseQty")} />

                                        <span className="fw-bold fs-4">{item.quantity}</span>

                                        <Button className="btn btn-outline-warning btn-sm" text="➕" onClick={() => handleQuantityChange(item, "increaseQty")} />
                                    </div>
                                </div>

                                <Button className="btn btn-outline-danger" text="Remove" onClick={() => handleRemove(item.id)} />
                            </div>
                        </div>
                    ))}
                    <div className="text-center mt-3 mb-3">
                        <h4 className="fw-bold fs-2"> Total Amount: ₹{totalPrice}</h4>
                    </div>

                    <div className="row mt-3">
                        <div className="col-md-6">
                            <div className="card p-3 h-100">
                                <h4 className="text-center mt-3 fs-4 fw-bold">Delivery Address</h4>

                                <InputField name="address" placeholder="Address" className="form-control mb-2 p-3 " value={deliveryData.address} onChange={handleChange} />
                                {errors.address && <small className="text-danger fw-bold">{errors.address}</small>}

                                <InputField name="city" placeholder="City" className="form-control mb-2 p-3" value={deliveryData.city} onChange={handleChange} />
                                {errors.city && <small className="text-danger fw-bold">{errors.city}</small>}

                                <InputField name="pincode" placeholder="Pincode" className="form-control mb-2 p-3" value={deliveryData.pincode} onChange={handleChange} />
                                {errors.pincode && <small className="text-danger fw-bold">{errors.pincode}</small>}

                                <InputField name="phone" placeholder="Phone Number" className="form-control mb-2 p-3" value={deliveryData.phone} onChange={handleChange} />
                                {errors.phone && <small className="text-danger fw-bold">{errors.phone}</small>}
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="card p-3 h-100">
                                <h4 className="text-center fs-4 fw-bold mb-3 mt-3">Payment Method</h4>

                                <div className="form-check fs-5 mt-3">
                                    <input className="form-check-input" type="radio" name="paymentMethod" value="COD" checked={paymentMethod === "COD"} onChange={(e) => {
                                        setPaymentMethod(e.target.value);
                                        setPaymentError("");
                                    }}
                                    />
                                    <label className="form-check-label" htmlFor="cod">
                                        Cash On Delivery(COD)
                                    </label>
                                </div>
                                {paymentError && (<small className="text-danger fw-bold">{paymentError}</small>)}
                            </div>
                        </div>
                    </div>

                    <div className="text-center my-3">
                        <Button className="btn btn-outline-success fw-bold mt-2 p-3 w-25 fs-4 mb-3" text="Place Order" onClick={handleSubmit} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;