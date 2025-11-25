'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(path.resolve(__dirname, '../../config/config.js'))[env];
const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

const {
  Warehouse,
  Product,
  PurchaseRequest,
  PurchaseRequestItem,
  Stock,
} = db;

if (Warehouse && PurchaseRequest) {
  PurchaseRequest.belongsTo(Warehouse, { foreignKey: 'warehouse_id' });
  Warehouse.hasMany(PurchaseRequest, { foreignKey: 'warehouse_id' });
}

if (PurchaseRequestItem && Product) {
  PurchaseRequestItem.belongsTo(Product, { foreignKey: 'product_id' });
  Product.hasMany(PurchaseRequestItem, { foreignKey: 'product_id' });
}

if (PurchaseRequestItem && PurchaseRequest) {
  PurchaseRequestItem.belongsTo(PurchaseRequest, { foreignKey: 'purchase_request_id' });
  PurchaseRequest.hasMany(PurchaseRequestItem, { foreignKey: 'purchase_request_id' });
}

if (Stock && Product) {
  Stock.belongsTo(Product, { foreignKey: 'product_id' });
  Product.hasMany(Stock, { foreignKey: 'product_id' });
}

if (Stock && Warehouse) {
  Stock.belongsTo(Warehouse, { foreignKey: 'warehouse_id' });
  Warehouse.hasMany(Stock, { foreignKey: 'warehouse_id' });
}

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
