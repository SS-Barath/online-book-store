const jwt = require("jsonwebtoken");

const generateResetToken = (email) => {
    const token = jwt.sign(
        { email },
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
    );
    return token;
};

module.exports = generateResetToken;
