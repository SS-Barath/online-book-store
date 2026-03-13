const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/connection");
const { User } = require("./userModel");

class Order extends Model {}

Order.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        totalAmount: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('Pending', 'Shipped', 'Delivered', 'Cancelled'),
            defaultValue: "Pending",
        },
        address: {
            type: DataTypes.STRING,
            allowNull:false
        },
        city: {
            type: DataTypes.STRING,
            allowNull: false
        },
        pincode: {
            type: DataTypes.STRING,
            allowNull:false
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        sequelize,
        modelName: "Order",
        tableName: "orders",
        timestamps: true
    }
);

User.hasMany(Order, {foreignKey: "userId"});
Order.belongsTo(User, {foreignKey: "userId"});

module.exports = { Order };