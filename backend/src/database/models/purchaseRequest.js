module.exports = (sequelize, DataTypes) => {
  const PurchaseRequest = sequelize.define(
    "PurchaseRequest",
    {
      reference: DataTypes.STRING,
      vendor: DataTypes.STRING,
      warehouse_id: DataTypes.INTEGER,
      status: DataTypes.STRING,
    },
    {
      tableName: "purchase_requests",
      underscored: true,
    }
  );

  PurchaseRequest.associate = (models) => {
    PurchaseRequest.belongsTo(models.Warehouse, { foreignKey: "warehouse_id" });
    PurchaseRequest.hasMany(models.PurchaseRequestItem, {
      foreignKey: "purchase_request_id",
    });
  };

  return PurchaseRequest;
};
