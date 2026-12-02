const bcrypt = require("bcrypt");
const { User } = require("../models/userModel");
const generateResetToken = require("../utils/generateResetToken");
const sendEmail = require("../utils/sendEmail");
const { Book } = require("../models/bookModel");
const { Order } = require("../models/orderModel");
const { OrderItem } = require("../models/orderItemModel");
const { Sequelize, Op } = require("sequelize");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const createAdminService =  async({name, email}) => {
    if(!name || !email){
        throw new Error("All fields are required");
    }

    const existingUser = await User.findOne({where: {email}});

    if(existingUser) {
        throw new Error("User already exists");
    }

    const tempPassword = Math.random().toString(36).slice(-8);

    const hashedPassword = await bcrypt.hash(tempPassword, 10);
    const token = generateResetToken(email);

    const expiry = new Date(Date.now() + 3600000);

    const admin = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin",
        passwordResetToken : token,
        passwordResetTokenExpires: expiry,
        mustChangePassword: true,
    });

    const resetLink = `${process.env.CLIENT_URL}/reset-password/${token}`;

    await sendEmail(
        email,
        "Admin Account Created",
        `Hello ${name},

            Your admin account has been created.

            Email: ${email},

            Reset your password: ${resetLink}`
    );

    return admin;

}

const getDashboardStatusService = async () => {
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
                model: Book, //select Book.title from OrderItem join Book on OrderItem.bookId = Book.id;
                attributes: ["title"],
            },
            {
                model: Order, //select status from order where status = 'Delivered';
                attributes: [],
                where: { status: "Delivered"},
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
              Sequelize.fn("SUM", Sequelize.literal("OrderItem.quantity * OrderItem.price")),"totalRevenue",
            ],
          ],
          include: [
            {
              model: Order,
              attributes: [],  //it don't return order columns
              where: { status: "Delivered" },  //filter only delivered orders
            },
          ],
          raw: true,  //returns plain object instead of SEQUELIZE object
        });
        const totalRevenue = Number(booksRevenue?.totalRevenue) || 0;

        return { totalUsers, totalBooks, totalOrders, topBooks, totalRevenue };
};

const resetPasswordService = async(token, password) => {

    if(!token) {
        throw new Error("Token missing");
    }

    if(!password) {
        throw new Error("Password is required");
    }

    let email;

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        email = decoded.email;
    }catch (error) {
        throw new Error("Invalid or Expired Token");
    }

    const user = await User.findOne({
        where: {
            email,
            passwordResetToken: token,
            passwordResetTokenExpires: { [Op.gt]: new Date()}, //expiry time > current time
        },
    });

    if(!user){
        throw new Error("Invalid or Expired Token");
    }

    const hashedNewPassword = await bcrypt.hash(password, 10);

    user.password = hashedNewPassword;
    user.passwordResetToken = null;
    user.passwordResetTokenExpires = null;
    user.mustChangePassword = false;

    await user.save();

    return true;
};

module.exports = { createAdminService, getDashboardStatusService, resetPasswordService };