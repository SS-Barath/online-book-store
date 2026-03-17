const sequelize = require("../config/connection");
const { Order } = require("../models/orderModel");
const { OrderItem } = require("../models/orderItemModel");
const { Book } = require("../models/bookModel");
const { Cart } = require("../models/cartModel");
const { User } = require("../models/userModel");
const sendEmail = require("../utils/sendEmail");

const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const {address, city, pincode, phone} = req.body || {};

    if(!address || !city || !pincode || !phone){
      return res.status(400).json({message: "Address, city, pincode and phone are required"});
    }

    const { order, orderDetails } = await sequelize.transaction(async (transactions) => {
      const cartItems = await Cart.findAll({
        where: { userId },
        include: [{ model: Book }],
        transaction: transactions,
      });

      if (cartItems.length === 0) {
        throw new Error("Your cart is empty. Add items to place an order.");
      }

      let totalAmount = 0;

      for(const item of cartItems){
        if(item.quantity > item.Book.stock){
          throw new Error(`Insufficient stock available for ${item.Book.title}`);
        }

        totalAmount += item.quantity * item.Book.price;
      }

      let orderDetails = "";

      cartItems.forEach((item) => {
        orderDetails += `
          Book: ${item.Book.title}
          Quantity: ${item.quantity}
          Price: ${item.Book.price}
          SubTotal: ${item.quantity * item.Book.price}`
      });

      const order = await Order.create(
        {
          userId,
          totalAmount,
          address,
          city,
          pincode,
          phone,
          status: "Pending",
        },
        {
          transaction: transactions,
        },
      );

      const orderItemsData = cartItems.map((item) => ({
        orderId: order.id,
        bookId: item.bookId,
        quantity: item.quantity,
        price: item.Book.price,
      }));

      await OrderItem.bulkCreate(orderItemsData, { transaction: transactions });

      for(const item of cartItems){
        const book = await Book.findByPk(item.bookId, { transaction: transactions });

        book.stock = book.stock - item.quantity;

        await book.save({ transaction: transactions });
      }
      await Cart.destroy({ where: { userId }, transaction: transactions });

      return { order, orderDetails};
    });

    const user = await User.findByPk(userId);

    await sendEmail(
      user.email,
      "Order Confirmation",
      `Hello ${user.name}
       
       Your Order ${order.id} has been placed successfully. 
       
       Order Details: ${orderDetails}

       Total Amount: ₹${order.totalAmount}
       
       Thank You for shopping with us!`,
    );

    res.status(200).json({ message: "Order placed successfully", order});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const { status } = req.body;

    const order = await Order.findByPk(orderId, {
      include: [
        {model: User},
        {model: OrderItem, include: [Book]}
      ]
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    let orderDetails = "";

    order.OrderItems.forEach((item) => {
      orderDetails += `
        Book: ${item.Book.title}
        Quantity: ${item.quantity}
        Price: ${item.price}
        Subtotal: ${item.quantity * item.price}`;
    });

    await sendEmail(
      order.User.email,
      `Order ${status} - Order ID ${order.id}`,
      `Hello ${order.User.name},
      
      Your Order #${order.id} status has been updated.
      New Status: ${status}

      Order Details: ${orderDetails}

      Total Amount: ₹${order.totalAmount}

      Thank you for shopping with us!`
    );

    res.json({ message: "Order status updated successfully", order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

//User can get all the orders

const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.findAll({
      where: { userId },
      include: [{ model: OrderItem, include: [Book] }],
    });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//Admin can get all the orders

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User, attributes: ["id","name"]},
        { model: OrderItem, include: [Book] }
      ],
  });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { placeOrder, getUserOrders, getAllOrders, updateOrderStatus };
