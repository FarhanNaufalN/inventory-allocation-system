"use strict";

module.exports = {
  async up(queryInterface) {
    const timestamp = new Date();

    const [warehouses] = await queryInterface.sequelize.query(
      `SELECT id, name FROM warehouses WHERE name IN ('Jakarta Main Warehouse', 'Surabaya Hub');`
    );

    const warehouseMap = Object.fromEntries(warehouses.map((w) => [w.name, w.id]));

    const rows = [
      {
        reference: "PR00001",
        vendor: "PT FOOM LAB GLOBAL",
        warehouse_id: warehouseMap["Jakarta Main Warehouse"],
        status: "draft",
      },
      {
        reference: "PR00002",
        vendor: "PT FOOM LAB GLOBAL",
        warehouse_id: warehouseMap["Surabaya Hub"],
        status: "pending",
      },
    ]
      .filter((row) => row.warehouse_id)
      .map((row) => ({
        ...row,
        created_at: timestamp,
        updated_at: timestamp,
      }));

    if (!rows.length) {
      throw new Error("Warehouse seed must run before purchase request seed");
    }

    await queryInterface.bulkInsert("purchase_requests", rows, {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(
      "purchase_requests",
      { reference: ["PR00001", "PR00002"] },
      {}
    );
  },
};

