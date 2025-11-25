module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Product",
    {
      sku: DataTypes.STRING,
      name: DataTypes.STRING,
    },
    {
      tableName: "products",
    }
  );

  Product.associate = (models) => {
    Product.hasMany(models.Stock, { foreignKey: "product_id" });
    Product.hasMany(models.PurchaseRequestItem, { foreignKey: "product_id" });
  };

  return Product;
};
