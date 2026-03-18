'use strict';
const bcrypt = require("bcrypt");
const { User } = require("../models/userModel");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash("SuperSecret123",10);

    await queryInterface.bulkInsert('users', [{
      name: "Saravanan",
      email: "saravanan2211@gmail.com",
      password: hashedPassword,
      role: "super-admin",
      createdAt: new Date(),
      updatedAt: new Date()
    }]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', { email: "saravanan2211@gmail.com"}, {});
  }
};
