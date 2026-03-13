'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('orders', [
      {
        userId: 1,
        totalAmount: 610.00,
        address: "12 Anna Street",
        city: "Chennai",
        pincode: "600001",
        phone: "9876543210",
        status: "Delivered",
        createdAt: new Date('2026-01-05'),
        updatedAt: new Date('2026-01-05')
      },
      {
        userId: 2,
        totalAmount: 840.00,
        address: "45 Gandhi Road",
        city: "Madurai",
        pincode: "625001",
        phone: "9876543211",
        status: "Delivered",
        createdAt: new Date('2026-01-10'),
        updatedAt: new Date('2026-01-10')
      },
      {
        userId: 3,
        totalAmount: 520.00,
        address: "78 Market Street",
        city: "Coimbatore",
        pincode: "641001",
        phone: "9876543212",
        status: "Pending",
        createdAt: new Date('2026-01-20'),
        updatedAt: new Date('2026-01-20')
      },
      {
        userId: 4,
        totalAmount: 260.00,
        address: "22 Temple Road",
        city: "Salem",
        pincode: "636001",
        phone: "9876543213",
        status: "Shipped",
        createdAt: new Date('2026-01-24'),
        updatedAt: new Date('2026-01-24')
      },
      {
        userId: 5,
        totalAmount: 610.00,
        address: "14 Lake View",
        city: "Trichy",
        pincode: "620001",
        phone: "9876543214",
        status: "Cancelled",
        createdAt: new Date('2026-01-27'),
        updatedAt: new Date('2026-01-27')
      },
      {
        userId: 6,
        totalAmount: 290.00,
        address: "56 Station Road",
        city: "Erode",
        pincode: "638001",
        phone: "9876543215",
        status: "Delivered",
        createdAt: new Date('2026-02-01'),
        updatedAt: new Date('2026-02-01')
      },
      {
        userId: 7,
        totalAmount: 430.00,
        address: "19 Bus Stand Road",
        city: "Tirunelveli",
        pincode: "627001",
        phone: "9876543216",
        status: "Pending",
        createdAt: new Date('2026-02-04'),
        updatedAt: new Date('2026-02-04')
      },
      {
        userId: 8,
        totalAmount: 520.00,
        address: "88 Main Road",
        city: "Vellore",
        pincode: "632001",
        phone: "9876543217",
        status: "Delivered",
        createdAt: new Date('2026-02-10'),
        updatedAt: new Date('2026-02-10')
      },
      {
        userId: 9,
        totalAmount: 270.00,
        address: "67 Park Street",
        city: "Thoothukudi",
        pincode: "628001",
        phone: "9876543218",
        status: "Cancelled",
        createdAt: new Date('2026-02-15'),
        updatedAt: new Date('2026-02-15')
      },
      {
        userId: 10,
        totalAmount: 150.00,
        address: "11 River Road",
        city: "Dindigul",
        pincode: "624001",
        phone: "9876543219",
        status: "Pending",
        createdAt: new Date('2026-02-18'),
        updatedAt: new Date('2026-02-18')
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('orders', null, {});
  }
};