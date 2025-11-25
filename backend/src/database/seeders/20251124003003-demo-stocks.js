"use strict";

module.exports = {
  async up(queryInterface) {
    const [warehouses] = await queryInterface.sequelize.query(
      `SELECT id, name FROM warehouses WHERE name IN ('Jakarta Main Warehouse', 'Surabaya Hub');`
    );

    const [products] = await queryInterface.sequelize.query(
      `SELECT id, sku FROM products WHERE sku IN ('ICYMINT', 'TROPBRST', 'BERRYCHL');`
    );

    const warehouseMap = Object.fromEntries(warehouses.map((w) => [w.name, w.id]));
    const productMap = Object.fromEntries(products.map((p) => [p.sku, p.id]));
    const timestamp = new Date();

    const rows = [
      {
        warehouse_id: warehouseMap["Jakarta Main Warehouse"],
        product_id: productMap["ICYMINT"],
        quantity: 150,
      },
      {
        warehouse_id: warehouseMap["Jakarta Main Warehouse"],
        product_id: productMap["TROPBRST"],
        quantity: 80,
      },
      {
        warehouse_id: warehouseMap["Surabaya Hub"],
        product_id: productMap["BERRYCHL"],
        quantity: 120,
      },
      {
        warehouse_id: warehouseMap["Surabaya Hub"],
        product_id: productMap["ICYMINT"],
        quantity: 60,
      },
    ]
      .filter((row) => row.warehouse_id && row.product_id)
      .map((row) => ({
        ...row,
        created_at: timestamp,
        updated_at: timestamp,
      }));

    if (!rows.length) {
      throw new Error("Seed data missing because prerequisite seeders not run");
    }

    await queryInterface.bulkInsert("stocks", rows, {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("stocks", null, {});
  },
};

