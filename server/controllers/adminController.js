const bcrypt = require("bcrypt");
const { User } = require("../models/userModel");
const { Book } = require("../models/bookModel");
const { Order } = require("../models/orderModel");
const { OrderItem } = require("../models/orderItemModel");
const Sequelize = require("sequelize");

require("dotenv").config();

const createAdmin = async(req, res) => {
    try{
        const { name, email, password } = req.body;

        if(!name || !email || !password) {
            return res.status(400).json({message: "All fields are required"});
        }

        const existingUser = await User.findOne({where: {email}});

        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const admin = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "admin"
        });

        // const { password: _, ...adminData} = admin.dataValues;

        res.status(201).json({
            message: "Admin created successfully",admin
        });
    }catch(error){
        res.status(500).json({error: error.message});
    }
};

const getDashboardStatus = async(req,res) => {
    try {
        const totalUsers = await User.count();
        const totalBooks = await Book.count();
        const totalOrders = await Order.count();

        const topBooksChart = await OrderItem.findAll({
            attributes: ["bookId", [Sequelize.fn("SUM", Sequelize.col("OrderItem.quantity")), "totalSold"]
            ],
            include: [{
                model: Book,
                attributes: ["title"]
            }],
            group: ["OrderItem.bookId", "Book.id"],
            order: [[Sequelize.literal("totalSold"), "DESC"]],
            limit: 5
        });

        const topBooks = topBooksChart.map(item => ({
            title: item.Book.title,
            totalSold: Number(item.dataValues.totalSold) || 0
        }));

        const booksRevenue = await OrderItem.findAll({
            attributes: [
                [Sequelize.fn("SUM", Sequelize.literal("quantity * price")), "totalRevenue"]
            ],
            raw: true
        });

        const totalRevenue = Number(booksRevenue[0]?.totalRevenue) || 0;

        res.json({
            totalUsers, totalBooks, totalOrders, topBooks, totalRevenue
        });
    }catch(error) {
        console.error("Dashboard Error: ",error.message);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createAdmin, getDashboardStatus };