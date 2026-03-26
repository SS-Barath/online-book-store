const jwt = require("jsonwebtoken");

const verifyResetToken = (req, res, next) => {
    try {
        const {token} = req.params;

        if(!token){
            return res.status(400).json({message: "Token missing"});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.resetUser = decoded;
        next();
    }catch(error) {
        return res.status(400).json({message: "Invalid or Expired Token"});
    }
};

module.exports = verifyResetToken;