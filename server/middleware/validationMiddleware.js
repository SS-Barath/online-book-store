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
    body("category").notEmpty().withMessage("Category is required"),
    body("price").notEmpty().withMessage("Price is required").isNumeric().withMessage("Price must be a number").custom((value) => value > 0).withMessage("Price must be greater than 0"),
    body("stock").notEmpty().withMessage("Stock is required").custom((value) => value >= 0).withMessage("Stock must be an positive integer"),
    body("image").notEmpty().withMessage("Image is required")
]

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array()});
    }
    next();
};

module.exports = { registerValidation, addBookValidation, validate };