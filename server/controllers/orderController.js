const sequelize = require("../config/connection");
const { Order } = require("../models/orderModel");
const { OrderItem } = require("../models/orderItemModel");
const { Book } = require("../models/bookModel");
const { Cart } = require("../models/cartModel");

const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await sequelize.transaction(async (transactions) => {
      const cartItems = await Cart.findAll({
        where: { userId },
        include: [{ model: Book }],
        transaction: transactions,
      });

      if (cartItems.length === 0) {
        throw new Error("Your cart is empty. Add items to place an order.");
      }

      let totalAmount = 0;

      cartItems.forEach((item) => {
        totalAmount += item.quantity * item.Book.price;
      });

      const order = await Order.create(
        {
          userId,
          totalAmount,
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

      await Cart.destroy({ where: { userId }, transaction: transactions });

      return order;
    
    });

    res.status(200).json({ message: "Order placed successfully", order: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async(req, res) => {
    try {
        const orderId = req.params.orderId;
        const { status } = req.body;

        const order = await Order.findByPk(orderId);

        if(!order){
            return res.status(404).json({ message: "Order not found"});
        }

        order.status = status;
        await order.save();

        res.json({ message: "Order status updated successfully", order});
    }catch(error){
        console.error(error);
        res.status(500).json({ message: error.message});
    }
}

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
      include: [{ model: OrderItem, include: [Book] }],
    });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { placeOrder, getUserOrders, getAllOrders, updateOrderStatus };
