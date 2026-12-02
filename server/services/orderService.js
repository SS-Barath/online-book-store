const sequelize = require("../config/connection");
const { OrderItem } = require("../models/orderItemModel");
const { Order } = require("../models/orderModel");
const { User } = require("../models/userModel");
const { Cart } = require("../models/cartModel");
const { Book } = require("../models/bookModel");

const placeOrderService = async (userId, { address, city, pincode, phone }) => {
  if (!address || !city || !pincode || !phone) {
    throw new Error("Address, city, pincode and phone are required");
  }

  const result = await sequelize.transaction(async (orderTransactions) => {
    const cartItems = await Cart.findAll({
      where: { userId },
      include: [{ model: Book }],
      transaction: orderTransactions,
    });

    if (cartItems.length === 0) {
      throw new Error("Your cart is empty. Add items to place an order.");
    }

    let totalAmount = 0;

    for (const item of cartItems) {
      if (item.quantity > item.Book.stock) {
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
          SubTotal: ${item.quantity * item.Book.price}`;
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
        transaction: orderTransactions,
      },
    );

    const orderItemsData = cartItems.map((item) => ({
      orderId: order.id,
      bookId: item.bookId,
      quantity: item.quantity,
      price: item.Book.price,
    }));

    await OrderItem.bulkCreate(orderItemsData, {
      transaction: orderTransactions,
    });

    for (const item of cartItems) {
      const book = item.Book;
      book.stock -= item.quantity;
      await book.save({ transaction: orderTransactions });
    }

    await Cart.destroy({
      where: { userId },
      transaction: orderTransactions,
    });

    return { order, orderDetails };
  });

  const user = await User.findByPk(userId);

  return { ...result, user };
};

const updateOrderStatusService = async(orderId, status) => {
    const allowedStatus = ["Pending", "Shipped", "Delivered", "Cancelled"];

    if(!allowedStatus.includes(status)){
        throw new Error("Invalid Status");
    }

    const order = await Order.findByPk(orderId, {
        include: [{model: User}, {model: OrderItem, include: [Book]}],
    });

    if(!order){
        throw new Error("Order not found");
    }

    if(order.status === status) {
        throw new Error("Order already has this status");
    }

    order.status = status;
    await order.save();

    let orderDetails = "";

    order.OrderItems.forEach((item) => {
        orderDetails += `
        -------------------------------
        Book: ${item.Book.title}
        Quantity: ${item.quantity}
        Price: ${item.price}
        Subtotal: ${item.quantity * item.price}`;
    });

    return { order, orderDetails };
}

const getUserOrdersService = async (userId) => {
    return await Order.findAll({
        where: {userId},
        include: [{model: OrderItem, include: [Book]}],
    });
};

const getAllOrdersService = async () => {
    return await Order.findAll({
        include: [
            {model: User, attributes: ["id", "name"]},
            {model: OrderItem, include: [Book]},
        ],
    });
};

module.exports = { placeOrderService, updateOrderStatusService, getUserOrdersService, getAllOrdersService };