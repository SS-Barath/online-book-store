const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/connection");
const { Order } = require("./orderModel");
const { Book } = require("./bookModel");

class OrderItem extends Model {}

OrderItem.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        orderId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        bookId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        }
    },
    {
        sequelize,
        modelName: "OrderItem",
        tableName: "order_items",
        timestamps: true
    }
);

Order.hasMany(OrderItem, {foreignKey: "orderId"});
OrderItem.belongsTo(Order, {foreignKey: "orderId"});

Book.hasMany(OrderItem, {foreignKey: "bookId"});
OrderItem.belongsTo(Book, {foreignKey: "bookId"});

module.exports = { OrderItem };