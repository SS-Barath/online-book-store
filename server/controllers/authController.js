const bcrypt = require("bcrypt");
const { User } = require("../models/userModel");
const { Order } = require("../models/orderModel");
const generateToken = require("../utils/token");

const registerUser = async (req, res) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email and password cannot be empty" });
    }

    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = generateToken(user);

    res.status(201).json({ message: "User registered successfully", token, 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
     });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "Invalid email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = generateToken(user);

    res.json({
      message: "Login Successfull",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findByPk(userId, {
      attributes: ["id", "name", "email", "role", "createdAt"],
    });

    if (!user) {
      return res.status(400).json({message: "User not found",});
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error(error);

    res.status(500).json({message: "Internal server error",});
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["id", "name", "email", "role", "createdAt"],
    });

    res.status(200).json({ users });
  } catch (error) {
    console.error(error);

    res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const { name, email } = req.body;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = name;
    user.email = email;

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const verifyCurrentPassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { currentPassword } = req.body;

    if(!currentPassword){
      return res.status(400).json({message: "Current password is required"});
    }

    const user = await User.findByPk(userId);
    if(!user){
      return res.status(404).json({message: "User not found"});
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if(!isMatch){
      return res.status(400).json({message: "Incorrect password. Please try again."});
    }

    res.status(200).json({message: "Password verified"});
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Internal Server Error"});
  }
};

const updatePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const {currentPassword, newPassword } = req.body;

    if(!currentPassword || !newPassword) {
      return res.status(400).json({message: "All fields are required"});
    }

    if(newPassword.length < 8) {
      return res.status(400).json({message: "New password must be atleast 8 characters"});
    }
    const user = await User.findByPk(userId);

    if(!user){
      return res.status(404).json({message: "User not found"});
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if(!isMatch){
      return res.status(400).json({message: "Incorrect current password"});
    }

    user.password = await bcrypt.hash(newPassword,10);
    await user.save();

    res.status(200).json({message: "Password updated successully"});
  }catch(error){
    console.error(error);
    res.status(500).json({message: "Internal Server Error"});
  }
};

const deleteUser = async (req, res) => {
  try {
    const currentUser = req.user;
    const userId = req.params.id;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    if(currentUser.role === "admin" && user.role != "user") {
      return res.status(403).json({message: "Admin can only delete normal users.",});
    }

    if(currentUser.role == "user"){
      return res.status(403).json({message: "Users are not allowed to delete anyone",});
    }

    if(currentUser.id === user.id){
      return res.status(400).json({message: "You cannot delete your own account",});
    }

    const userOrders = await Order.findOne({ where: {userId: userId}});

    if(userOrders) {
      return res.status(400).json({
        message: "User has purchased books.Cannot delete."
      });
    }

    await user.destroy();

    res.json({ message: "User Deleted Successfully!" });
  } catch (error) {
    console.error(error);

    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  getAllUsers,
  updateProfile,
  verifyCurrentPassword,
  updatePassword,
  deleteUser,
};
