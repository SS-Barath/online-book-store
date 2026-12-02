const sendEmail = require("../utils/sendEmail");
const { placeOrderService, updateOrderStatusService, getUserOrdersService, getAllOrdersService } = require("../services/orderService");

const placeOrder = async (req, res) => {
  try {
    const { order, orderDetails, user} = await placeOrderService(req.user.id, req.body);

    try {
      await sendEmail(
        user.email,
        "Order Confirmation",
        `Hello ${user.name}
       
         Your Order ${order.id} has been placed successfully.
       
         Order Details: ${orderDetails}

         Total Amount: ₹${order.totalAmount}
       
         Thank You for shopping with us!`,
       );
    } catch (error) {
      console.error("Email failed: ", error.message);
    }

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { order, orderDetails } = await updateOrderStatusService( req.params.orderId, req.body.status );

    await sendEmail(
      order.User.email,
      `Order ${order.status} - Order ID ${order.id}`,
      `Hello ${order.User.name},
      
      Your Order #${order.id} status has been updated.
      New Status: ${order.status}

      Order Details: ${orderDetails}

      Total Amount: ₹${order.totalAmount}

      Thank you for shopping with us!`,
    );

    res.json({ message: "Order status updated successfully", order });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

//User can get all the orders

const getUserOrders = async (req, res) => {
  try {
    const orders = await getUserOrdersService(req.user.id);

    res.json({ orders });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Admin can get all the orders

const getAllOrders = async (req, res) => {
  try {
    const orders = await getAllOrdersService();
    res.json({ orders });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { placeOrder, getUserOrders, getAllOrders, updateOrderStatus };
