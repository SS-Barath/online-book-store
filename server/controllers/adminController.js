const { createAdminService, getDashboardStatusService, resetPasswordService } = require("../services/adminService");

const createAdmin = async (req, res) => {
  try {
    await createAdminService(req.body);

    res.status(201).json({ message: "Admin created and mail sent successfully", });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

const getDashboardStatus = async (req, res) => {
  try {
    const data = await getDashboardStatusService();
    res.json(data);
  } catch (error) {
    console.error("Dashboard Error: ", error.message);
    res.status(400).json({ message: error.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    await resetPasswordService(token, password);

    res.json({ message: "Password Reset Successfully!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createAdmin, getDashboardStatus, resetPassword };
