'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('order_items', [
      {
        orderId: 19,
        bookId: 3,
        quantity: 2,
        price: 170.00,
        createdAt: new Date('2026-01-05'),
        updatedAt: new Date('2026-01-05')
      },
      {
        orderId: 19,
        bookId: 7,
        quantity: 1,
        price: 270.00,
        createdAt: new Date('2026-01-05'),
        updatedAt: new Date('2026-01-05')
      },
      {
        orderId: 20,
        bookId: 1,
        quantity: 1,
        price: 150.00,
        createdAt: new Date('2026-01-10'),
        updatedAt: new Date('2026-01-10')
      },
      {
        orderId: 20,
        bookId: 5,
        quantity: 3,
        price: 230.00,
        createdAt: new Date('2026-01-10'),
        updatedAt: new Date('2026-01-10')
      },
      {
        orderId: 21,
        bookId: 2,
        quantity: 1,
        price: 160.00,
        createdAt: new Date('2026-01-20'),
        updatedAt: new Date('2026-01-20')
      },
      {
        orderId: 21,
        bookId: 8,
        quantity: 2,
        price: 180.00,
        createdAt: new Date('2026-01-20'),
        updatedAt: new Date('2026-01-20')
      },
      {
        orderId: 22,
        bookId: 6,
        quantity: 1,
        price: 260.00,
        createdAt: new Date('2026-01-24'),
        updatedAt: new Date('2026-01-24')
      },
      {
        orderId: 23,
        bookId: 4,
        quantity: 2,
        price: 180.00,
        createdAt: new Date('2026-01-27'),
        updatedAt: new Date('2026-01-27')
      },
      {
        orderId: 23,
        bookId: 9,
        quantity: 1,
        price: 250.00,
        createdAt: new Date('2026-01-27'),
        updatedAt: new Date('2026-01-27')
      },
      {
        orderId: 24,
        bookId: 10,
        quantity: 1,
        price: 290.00,
        createdAt: new Date('2026-02-01'),
        updatedAt: new Date('2026-02-01')
      },
      {
        orderId: 25,
        bookId: 2,
        quantity: 1,
        price: 160.00,
        createdAt: new Date('2026-02-04'),
        updatedAt: new Date('2026-02-04')
      },
      {
        orderId: 25,
        bookId: 6,
        quantity: 1,
        price: 260.00,
        createdAt: new Date('2026-02-04'),
        updatedAt: new Date('2026-02-04')
      },
      {
        orderId: 26,
        bookId: 3,
        quantity: 1,
        price: 170.00,
        createdAt: new Date('2026-02-10'),
        updatedAt: new Date('2026-02-10')
      },
      {
        orderId: 26,
        bookId: 9,
        quantity: 1,
        price: 250.00,
        createdAt: new Date('2026-02-10'),
        updatedAt: new Date('2026-02-10')
      },
      {
        orderId: 27,
        bookId: 7,
        quantity: 1,
        price: 270.00,
        createdAt: new Date('2026-02-15'),
        updatedAt: new Date('2026-02-15')
      },
      {
        orderId: 28,
        bookId: 1,
        quantity: 1,
        price: 150.00,
        createdAt: new Date('2026-02-18'),
        updatedAt: new Date('2026-02-18')
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('order_items', null, {});
  }
};