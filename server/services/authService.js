const bcrypt = require("bcrypt");
const { Order } = require("../models/orderModel");
const { User } = require("../models/userModel");
const generateToken = require("../utils/generateToken");

const registerUserService = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new Error("Name, email and password cannot be empty");
  }

  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = generateToken(user);

  return { user, token };
};

const loginUserService = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new Error("Invalid email");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid password");
  }

  if (user.mustChangePassword) {
    return {
      message: "Password reset required",
      mustReset: true,
      resetToken: user.passwordResetToken,
    };
  }

  const token = generateToken(user);

  return { token };
};

const getAllUsersService = async () => {
    const users = await User.findAll({
      attributes: ["id", "name", "email", "role", "createdAt"],
    });

    return users;
};

const getCurrentUserService = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: ["id", "name", "email", "role", "createdAt"],
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

const updateProfileService = async (userId, { name, email }) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if(email && email !== user.email){
    const existingUser = await User.findOne({ where: { email }});
    if(existingUser) {
        throw new Error("Email already in use");
    }
  }
  user.name = name || user.name;
  user.email = email || user.email;

  await user.save();

  return {
    message: "Profile updated Successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const verifyCurrentPasswordService = async (userId, currentPassword) => {
  if (!currentPassword) {
    throw new Error("Current password is required");
  }

  const user = await User.findByPk(userId);
  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) {
    throw new Error("Incorrect password. Please try again.");
  }

  return true;
};

const updatePasswordService = async (userId, currentPassword, newPassword) => {
  if (!currentPassword || !newPassword) {
    throw new Error("All fields are required");
  }

  if (newPassword.length < 8) {
    throw new Error("New password must be atleast 8 characters");
  }

  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) {
    throw new Error("Incorrect current password");
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  return true;
};

const deleteUserService = async (currentUser, userId) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (currentUser.role === "admin" && user.role !== "user") {
    throw new Error("Admin can only delete normal users.");
  }

  if (currentUser.role === "user") {
    throw new Error("Users are not allowed to delete anyone");
  }

  if (currentUser.id === user.id) {
    throw new Error("You cannot delete your own account");
  }

  const userOrders = await Order.findOne({ where: { userId } });

  if (userOrders) {
    throw new Error("User has purchased books.Cannot delete.");
  }

  await user.destroy();

  return true;
};

module.exports = {
  registerUserService,
  loginUserService,
  getAllUsersService,
  getCurrentUserService,
  updateProfileService,
  verifyCurrentPasswordService,
  updatePasswordService,
  deleteUserService,
};
