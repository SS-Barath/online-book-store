const { Cart } = require("../models/cartModel");
const { Book } = require("../models/bookModel");

const addToCart = async(req, res) => {
    try{
        const userId = req.user.id;
        const { bookId, quantity } = req.body;

        if(!bookId || quantity < 1) {
            return res.status(400).json({ message: "Book ID and valid quantity are required"});
        }

        const book = await Book.findByPk(bookId);

        if(!book){
            return res.status(404).json({ message: "Book not found"});
        }

        if(quantity > book.stock){
            return res.status(400).json({ message: `Only ${book.stock} books available in stock`});
        }

        const existingCartItem = await Cart.findOne({ where: { userId, bookId}});

        if(existingCartItem){
            existingCartItem.quantity += quantity;
            await existingCartItem.save();
            return res.status(200).json({ message: "Cart updated", cart: existingCartItem});
        }

        const cartItem = await Cart.create({ userId, bookId, quantity });
        res.status(201).json({ message: "Book added to cart", cart: cartItem});
    } catch(error){
        console.error(error);
        res.status(500).json({message: "Internal Server error"});
    }
};

const getUserCart = async(req,res) => {
    try {
        const userId = req.user.id;
        const cartItems = await Cart.findAll({
            where: { userId },
            include: [{ model: Book, attributes: ["id", "title", "price", "stock", "image"]}]
        });

        if(cartItems.length === 0){
            return res.status(200).json({ message: "Cart some empty. Add some books to the cart.", cart: []});
        }

        res.status(200).json({ message: "Cart fetched successfully", cart: cartItems });
    
    }catch(error){
        console.error(error);
        res.status(500).json({ message: "Internal Server Error"});
    }
};

const updateCartItem = async(req,res) => {
    try {
        const userId = req.user.id;
        const cartId = req.params.cartId;
        const { quantity } = req.body;

        const cartItem = await Cart.findOne({ where: { id: cartId, userId}});

        if(!cartItem){
            return res.status(404).json({ message: "Cart item not found"});
        }

        if(quantity < 1){
            return res.status(400).json({ message: "Quantity must be atleast 1"});
        }

        cartItem.quantity = quantity;
        await cartItem.save();

        res.status(200).json({ message: "Cart updated", cart: cartItem});
    } catch(error) {
        console.error(error);
        res.status(500).json({message: "Internal Server Error"});
    }
};

const removeCartItem = async(req,res) => {
    try {
        const userId = req.user.id;
        const cartId = req.params.cartId;

        const cartItem = await Cart.findOne({ where: {id: cartId, userId}});

        if(!cartItem){
            return res.status(404).json({ message: "Cart item not found"});
        }

        await cartItem.destroy();
        res.status(200).json({message: "Cart item removed"});
    }catch (error) {
        console.error(error);
        res.status(500).json({message: "Internal Server Error"});
    }
};

module.exports = { addToCart, getUserCart, updateCartItem, removeCartItem };