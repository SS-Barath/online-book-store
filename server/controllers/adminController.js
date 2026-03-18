const bcrypt = require("bcrypt");
const { User } = require("../models/userModel");
const { Book } = require("../models/bookModel");
const { Order } = require("../models/orderModel");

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

        res.json({
            totalUsers, totalBooks, totalOrders
        });
    }catch(error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createAdmin, getDashboardStatus };