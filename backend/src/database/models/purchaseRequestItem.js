module.exports = (sequelize, DataTypes) => {
  const PurchaseRequestItem = sequelize.define(
    "PurchaseRequestItem",
    {
      purchase_request_id: DataTypes.INTEGER,
      product_id: DataTypes.INTEGER,
      quantity: DataTypes.INTEGER,
    },
    {
      tableName: "purchase_request_items",
      underscored: true,
    }
  );

  PurchaseRequestItem.associate = (models) => {
    PurchaseRequestItem.belongsTo(models.PurchaseRequest, {
      foreignKey: "purchase_request_id",
    });

    PurchaseRequestItem.belongsTo(models.Product, {
      foreignKey: "product_id",
    });
  };

  return PurchaseRequestItem;
};
