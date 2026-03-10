'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('orders', [
      {
        userId: 1,
        totalAmount: 610.00,
        status: 'Delivered',
        createdAt: new Date('2026-01-05'),
        updatedAt: new Date('2026-01-05')
      },
      {
        userId: 2,
        totalAmount: 840.00,
        status: 'Delivered',
        createdAt: new Date('2026-01-10'),
        updatedAt: new Date('2026-01-10')
      },
      {
        userId: 3,
        totalAmount: 520.00,
        status: 'Pending',
        createdAt: new Date('2026-01-20'),
        updatedAt: new Date('2026-01-20')
      },
      {
        userId: 4,
        totalAmount: 260.00,
        status: 'Shipped',
        createdAt: new Date('2026-01-24'),
        updatedAt: new Date('2026-01-24')
      },
      {
        userId: 5,
        totalAmount: 610.00,
        status: 'Cancelled',
        createdAt: new Date('2026-01-27'),
        updatedAt: new Date('2026-01-27')
      },
      {
        userId: 6,
        totalAmount: 290.00,
        status: 'Delivered',
        createdAt: new Date('2026-02-01'),
        updatedAt: new Date('2026-02-01')
      },
      {
        userId: 7,
        totalAmount: 430.00,
        status: 'Pending',
        createdAt: new Date('2026-02-04'),
        updatedAt: new Date('2026-02-04')
      },
      {
        userId: 8,
        totalAmount: 520.00,
        status: 'Delivered',
        createdAt: new Date('2026-02-10'),
        updatedAt: new Date('2026-02-10')
      },
      {
        userId: 9,
        totalAmount: 270.00,
        status: 'Cancelled',
        createdAt: new Date('2026-02-15'),
        updatedAt: new Date('2026-02-15')
      },
      {
        userId: 10,
        totalAmount: 150.00,
        status: 'Pending',
        createdAt: new Date('2026-02-18'),
        updatedAt: new Date('2026-02-18')
      }
    ],{});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('orders', null, {});
  }
};
