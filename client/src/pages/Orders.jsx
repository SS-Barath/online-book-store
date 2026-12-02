import { useEffect, useState } from "react";
import { getUserOrders } from "../services/orderService";

const Orders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        let isActive = true;
        getUserOrders()
            .then((data) => {
                if (isActive) setOrders(data.orders);
            })
            .catch((error) => console.error(error));

        return () => {
            isActive = false;
        };
    }, []);

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">My-Orders</h2>

            {orders.length === 0 ? (
                <p className="text-center">No Orders yet</p>
            ) : (
                orders.map((order) => (

                    <div className="card mb-4 shadow" key={order.id}>
                        <div className="card-header d-flex justify-content-between">
                            <span>Order ID: {order.id}</span>
                            <span>Status: {order.status}</span>
                        </div>

                        <div className="card-body">
                            {order.OrderItems.map((item) => (
                                <div key={item.id} className="d-flex align-items-center mb-3">

                                    <img src={item.Book.image?.startsWith("http") ? item.Book.image : `http://localhost:4000${item.Book.image}` } alt={item.Book.title} style={{ width: "70px", marginRight: "15px" }} />

                                    <div className="flex-grow-1">
                                        <h6>{item.Book.title}</h6>
                                        <p className="text-muted mb-0">
                                            {item.price} * {item.quantity}
                                        </p>
                                    </div>

                                </div>
                            ))}

                            <h5 className="text-end fs-3 fw-bold">
                                Total: {order.totalAmount}
                            </h5>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Orders;