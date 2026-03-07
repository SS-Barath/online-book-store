const bcrypt = require("bcrypt");
const User = require("../models/userModel");
require("dotenv").config();

const createAdmin = async(req, res) => {
    try{
        if(req.headers.secret !== process.env.ADMIN_SECRET_KEY){
            return res.status(403).json({message: "Not allowed"});
        }

        const {name,email,password} = req.body;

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

        res.status(201).json({
            message: "Admin created successfully",admin
        });
    }catch(error){
        res.status(500).json({error: error.message});
    }
};

module.exports = { createAdmin };