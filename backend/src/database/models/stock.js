module.exports = (sequelize, DataTypes) => {
  const Stock = sequelize.define(
    "Stock",
    {
      product_id: DataTypes.INTEGER,
      warehouse_id: DataTypes.INTEGER,
      quantity: DataTypes.INTEGER,
    },
    {
      tableName: "stocks",
      underscored: true,
    }
  );

  Stock.associate = (models) => {
    Stock.belongsTo(models.Product, { foreignKey: "product_id" });
    Stock.belongsTo(models.Warehouse, { foreignKey: "warehouse_id" });
  };

  return Stock;
};
