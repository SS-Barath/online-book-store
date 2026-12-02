const { Book } = require("../models/bookModel");
const { Cart } = require("../models/cartModel");

const addToCartService = async (userId, { bookId, quantity }) => {
  quantity = Number(quantity);

  if (!bookId || !quantity || quantity < 1) {
    throw new Error("Book ID and valid quantity are required");
  }

  const book = await Book.findByPk(bookId);

  if (!book) {
    throw new Error("Book not found");
  }

  if (quantity > book.stock) {
    throw new Error(`Only ${book.stock} books available in stock`);
  }

  const existingCartItem = await Cart.findOne({ where: { userId, bookId } });

  if (existingCartItem) {
    const newQuantity = existingCartItem.quantity + quantity;

    if(newQuantity > book.stock){
        throw new Error(`Only ${book.stock} books available in stock`);
    }

    existingCartItem.quantity = newQuantity;
    await existingCartItem.save();

    return {message: "Cart updated", cart: existingCartItem};
  }

  const cartItem = await Cart.create({ userId, bookId, quantity });

  return cartItem;
};

const getUserCartService = async (userId) => {
  const cartItems = await Cart.findAll({
    where: { userId },
    include: [
      { model: Book, attributes: ["id", "title", "price", "stock", "image"] },
    ],
  });

  return cartItems;
};

const updateCartItemService = async (userId, cartId, quantity) => {

  quantity = Number(quantity);
  if (!quantity || quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }

  const cartItem = await Cart.findOne({
    where: { id: cartId, userId },
    include: [Book],
  });

  if (!cartItem) {
    throw new Error("Cart item not found");
  }

  if(!cartItem.Book) {
    throw new Error("Book details not found");
  }

  if (quantity > cartItem.Book.stock) {
    throw new Error(`Only ${cartItem.Book.stock} books available in stock`);
  }

  cartItem.quantity = quantity;
  await cartItem.save();

  return cartItem;
};

const removeCartItemService = async (userId, cartId) => {
  const cartItem = await Cart.findOne({ where: { id: cartId, userId } });

  if (!cartItem) {
    throw new Error("Cart item not found");
  }

  await cartItem.destroy();

  return true;
};

module.exports = { addToCartService, getUserCartService, updateCartItemService, removeCartItemService };