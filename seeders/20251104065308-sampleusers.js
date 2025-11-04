'use strict';
let md5 = require('md5')
const now = new Date()

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('users', [
 {
 username: "arya bima",name: "bima",
 email: "bima@gmail.com",
 password: md5("12345"),
 role : "Siswa",
 createdAt : now,
 updatedAt : now
 },
 {
 username: "harry dwiki",
 name: "dwiki",
 email: "dwiki@gmail.com",
 password: md5("12345"),
 role : "guru",
 createdAt : now,
 updatedAt : now
 },
 {
 username: "ron abudul",
 name: "ron",
 email: "ron@gmail.com",
 password: md5("12345"),
 role : "Siswa",
 createdAt : now,
 updatedAt : now
 }
 ])
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
