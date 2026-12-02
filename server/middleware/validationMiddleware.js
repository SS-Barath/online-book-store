const { body, validationResult } = require("express-validator");

const registerValidation = [
  body("name").notEmpty().withMessage("Name is required").matches(/^[a-zA-Z0-9 ]+$/).withMessage("Name can only letters and numbers, no special characters"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 8 }).withMessage("Password must be atleast 8 characters;"),
];

const addBookValidation = [
    body("title").notEmpty().withMessage("Title is required"),
    body("author").notEmpty().withMessage("Author is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("categoryId").notEmpty().withMessage("Category is required").isInt().withMessage("Category must be an integer").toInt(),
    body("price").notEmpty().withMessage("Price is required").isFloat({ gt: 0}).withMessage("Price must be greater than 0").toFloat(),
    body("stock").notEmpty().withMessage("Stock is required").isInt({min: 0}).withMessage("Stock must be an positive integer").toInt(),
]

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        const formattedErrors = errors.array().map(error => ({
            field: error.path,
            message: error.message,
        }))
        return res.status(400).json({ errors: formattedErrors });
    }
    next();
};

module.exports = { registerValidation, addBookValidation, validate };