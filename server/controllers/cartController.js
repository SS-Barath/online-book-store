const { addToCartService, getUserCartService, updateCartItemService, removeCartItemService } = require("../services/cartService");

const addToCart = async(req, res) => {
    try{
        const cart = await addToCartService(req.user.id, req.body);
        res.status(201).json({ message: "Book added to cart", cart });
    }catch (error) {
        res.status(400).json({message: error.message});
    }
};

const getUserCart = async(req,res) => {
    try {
        const cartItems = await getUserCartService(req.user.id);
        if(!cartItems || cartItems.length === 0){
            return res.status(200).json({ message: "Cart is empty. Add some books to the cart.", cart: []});
        }

        res.status(200).json({ message: "Cart fetched successfully", cart: cartItems });
    }catch(error){
        res.status(400).json({ message: error.message});
    }
};

const updateCartItem = async(req,res) => {
    try {
        const cart = await updateCartItemService( req.user.id, req.params.cartId, req.body.quantity );
        res.status(200).json({ message: "Cart updated", cart});
    } catch(error) {
        res.status(400).json({message: error.message});
    }
};

const removeCartItem = async(req,res) => {
    try {
        const cartId = req.params.cartId;
        await removeCartItemService(req.user.id, cartId);
        res.status(200).json({message: "Cart item removed"});
    }catch (error) {
        res.status(400).json({message: error.message });
    }
};

module.exports = { addToCart, getUserCart, updateCartItem, removeCartItem };