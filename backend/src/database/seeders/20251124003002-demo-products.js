"use strict";

module.exports = {
  async up(queryInterface) {
    const timestamp = new Date();

    await queryInterface.bulkInsert(
      "products",
      [
        {
          name: "Icy Mint",
          sku: "ICYMINT",
          stock: 0,
          createdAt: timestamp,
          updatedAt: timestamp,
        },
        {
          name: "Tropical Burst",
          sku: "TROPBRST",
          stock: 0,
          createdAt: timestamp,
          updatedAt: timestamp,
        },
        {
          name: "Berry Chill",
          sku: "BERRYCHL",
          stock: 0,
          createdAt: timestamp,
          updatedAt: timestamp,
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("products", null, {});
  },
};

