"use strict";

module.exports = {
  async up(queryInterface) {
    const [purchaseRequests] = await queryInterface.sequelize.query(
      `SELECT id, reference FROM purchase_requests WHERE reference IN ('PR00001', 'PR00002');`
    );

    if (!purchaseRequests.length) {
      throw new Error("Purchase request seed must run before purchase request items seed");
    }

    const [products] = await queryInterface.sequelize.query(
      `SELECT id, sku FROM products WHERE sku IN ('ICYMINT', 'TROPBRST', 'BERRYCHL');`
    );

    const prMap = Object.fromEntries(purchaseRequests.map((pr) => [pr.reference, pr.id]));
    const productMap = Object.fromEntries(products.map((product) => [product.sku, product.id]));
    const timestamp = new Date();

    const rows = [
      {
        purchase_request_id: prMap["PR00001"],
        product_id: productMap["ICYMINT"],
        quantity: 200,
      },
      {
        purchase_request_id: prMap["PR00001"],
        product_id: productMap["TROPBRST"],
        quantity: 120,
      },
      {
        purchase_request_id: prMap["PR00002"],
        product_id: productMap["BERRYCHL"],
        quantity: 90,
      },
    ]
      .filter((row) => row.purchase_request_id && row.product_id)
      .map((row) => ({
        ...row,
        created_at: timestamp,
        updated_at: timestamp,
      }));

    if (!rows.length) {
      throw new Error("Product seed must run before purchase request items seed");
    }

    await queryInterface.bulkInsert("purchase_request_items", rows, {});
  },

  async down(queryInterface) {
    const [purchaseRequests] = await queryInterface.sequelize.query(
      `SELECT id FROM purchase_requests WHERE reference IN ('PR00001', 'PR00002');`
    );
    const ids = purchaseRequests.map((pr) => pr.id);
    if (!ids.length) {
      return;
    }

    await queryInterface.bulkDelete(
      "purchase_request_items",
      { purchase_request_id: ids },
      {}
    );
  },
};

