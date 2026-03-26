const bcrypt = require("bcrypt");
const { User } = require("../models/userModel");
const { Book } = require("../models/bookModel");
const { Order } = require("../models/orderModel");
const { OrderItem } = require("../models/orderItemModel");
const Sequelize = require("sequelize");
const { Op } = require("sequelize");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");
require("dotenv").config();

const createAdmin = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const TEMP_PASSWORD = Math.random().toString(36).slice(-8);

    const hashedPassword = await bcrypt.hash(TEMP_PASSWORD, 10);
    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    const expiry = new Date(Date.now() + 3600000);

    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
      passwordResetToken: token,
      passwordResetTokenExpires: expiry,
      mustChangePassword: true,
    });

    const resetLink = `http://localhost:5173/reset-password/${token}`;
    console.log("RESET TOKEN :", token);
    console.log("Temporary Password: ", TEMP_PASSWORD);

    await sendEmail(
      email,
      "Admin Account Created",
      `Hello ${name},

        Your admin account has been created.

        Email: ${email}
        Temporary Password: ${TEMP_PASSWORD}

        You must reset your password: ${resetLink}`,
    );

    res.status(201).json({
      message: "Admin created and mail sent successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

const getDashboardStatus = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalBooks = await Book.count();
    const totalOrders = await Order.count();

    const topBooksChart = await OrderItem.findAll({
      attributes: [
        "bookId",
        [Sequelize.fn("SUM", Sequelize.col("OrderItem.quantity")), "totalSold"],
      ],
      include: [
        {
          model: Book,
          attributes: ["title"],
        },
        {
          model: Order,
          attributes: [],
          where: { status: "Delivered" },
        },
      ],
      group: ["OrderItem.bookId", "Book.id"],
      order: [[Sequelize.literal("totalSold"), "DESC"]],
      limit: 5,
    });

    const topBooks = topBooksChart.map((item) => ({
      title: item.Book.title,
      totalSold: Number(item.dataValues.totalSold) || 0,
    }));

    const booksRevenue = await OrderItem.findOne({
      attributes: [
        [
          Sequelize.fn(
            "SUM",
            Sequelize.literal("OrderItem.quantity * OrderItem.price"),
          ),
          "totalRevenue",
        ],
      ],
      include: [
        {
          model: Order,
          attributes: [],
          where: { status: "Delivered" },
        },
      ],
      raw: true,
    });
    const totalRevenue = Number(booksRevenue?.totalRevenue) || 0;

    res.json({ totalUsers, totalBooks, totalOrders, topBooks, totalRevenue });
  } catch (error) {
    console.error("Dashboard Error: ", error.message);
    res.status(500).json({ error: error.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!token) {
      return res.status(400).json({ message: "Token missing" });
    }

    const user = await User.findOne({
      where: {
        email: req.resetUser.email,
        passwordResetToken: token,
        passwordResetTokenExpires: { [Op.gt]: new Date() }, // expiry time > current time
      },
    });

    console.log("Token from URL:", token);
    console.log("Decoded email:", req.resetUser);

    if (!user) {
      return res.status(400).json({ message: "Invalid or Expired Token" });
    }

    const hashedNewPassword = await bcrypt.hash(password, 10);

    user.password = hashedNewPassword;
    user.passwordResetToken = null;
    user.passwordResetTokenExpires = null;
    user.mustChangePassword = false;

    await user.save();

    res.json({ message: "Password Reset Successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createAdmin, getDashboardStatus, resetPassword };
