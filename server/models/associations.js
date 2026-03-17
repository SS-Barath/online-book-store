const { User } = require("./userModel");
const { Order } = require("./orderModel");
const { OrderItem } = require("./orderItemModel");
const { Book } = require("./bookModel");

User.hasMany(Order, {foreignKey: "userId"});
Order.belongsTo(User, {foreignKey: "userId"});

Order.hasMany(OrderItem, {foreignKey: "orderId"});
OrderItem.belongsTo(Order, {foreignKey: "orderId"});

OrderItem.belongsTo(Book, {foreignKey: "bookId"});

module.exports = {};