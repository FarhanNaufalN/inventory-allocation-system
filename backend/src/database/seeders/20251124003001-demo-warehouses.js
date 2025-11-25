"use strict";

module.exports = {
  async up(queryInterface) {
    const timestamp = new Date();

    await queryInterface.bulkInsert(
      "warehouses",
      [
        {
          name: "Jakarta Main Warehouse",
          address: "Jl. Gatot Subroto No. 12, Jakarta",
          created_at: timestamp,
          updated_at: timestamp,
        },
        {
          name: "Surabaya Hub",
          address: "Jl. Ahmad Yani No. 8, Surabaya",
          created_at: timestamp,
          updated_at: timestamp,
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("warehouses", null, {});
  },
};

