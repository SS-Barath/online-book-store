const { registerUserService, loginUserService, getCurrentUserService, updateProfileService, updatePasswordService, deleteUserService, verifyCurrentPasswordService, getAllUsersService } = require("../services/authService");

const registerUser = async (req, res) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const { token } = await registerUserService(req.body);

    res.status(201).json({ message: "User registered successfully", token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const result = await loginUserService(req.body);

    if (result.mustReset) {
      return res.status(403).json(result);
    }

    res.json({ message: "Login Successful", token: result.token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = await getCurrentUserService(req.user.id);
    res.status(200).json({ user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUsersService();
    res.status(200).json({ users });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const result = await updateProfileService(req.user.id, req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const verifyCurrentPassword = async (req, res) => {
  try {
    await verifyCurrentPasswordService(req.user.id, req.body.currentPassword);
    res.status(200).json({ message: "Password verified" });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

const updatePassword = async (req, res) => {
  try {
    await updatePasswordService(
      req.user.id,
      req.body.currentPassword,
      req.body.newPassword,
    );

    res.status(200).json({ message: "Password updated successully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    await deleteUserService(req.user, req.params.id);

    res.json({ message: "User Deleted Successfully!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, getCurrentUser, getAllUsers, updateProfile, verifyCurrentPassword, updatePassword, deleteUser };
