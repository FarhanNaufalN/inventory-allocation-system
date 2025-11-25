const models = require('../database/models');

const ProductRepository = require('../repositories/product.repository');
const PurchaseRequestRepository = require('../repositories/purchaseRequest.repository');
const PurchaseRequestItemRepository = require('../repositories/purchaseRequestItem.repository');
const StockRepository = require('../repositories/stock.repository');
const WarehouseRepository = require('../repositories/warehouse.repository');

const ProductService = require('../services/product.service');
const PurchaseRequestService = require('../services/purchaseRequest.service');
const StockService = require('../services/stock.service');
const WarehouseService = require('../services/warehouse.service');
const HubFoomService = require('../services/hubFoom.service');

const hubClient = new HubFoomService();

const productRepository = new ProductRepository({
  Product: models.Product,
});

const warehouseRepository = new WarehouseRepository({
  Warehouse: models.Warehouse,
});

const stockRepository = new StockRepository({
  Stock: models.Stock,
  Product: models.Product,
  Warehouse: models.Warehouse,
});

const purchaseRequestRepository = new PurchaseRequestRepository({
  PurchaseRequest: models.PurchaseRequest,
  PurchaseRequestItem: models.PurchaseRequestItem,
  Product: models.Product,
  Warehouse: models.Warehouse,
});

const purchaseRequestItemRepository = new PurchaseRequestItemRepository({
  PurchaseRequestItem: models.PurchaseRequestItem,
});

const productService = new ProductService({
  productRepository,
});

const warehouseService = new WarehouseService({
  warehouseRepository,
});

const stockService = new StockService({
  stockRepository,
});

const purchaseRequestService = new PurchaseRequestService({
  sequelize: models.sequelize,
  purchaseRequestRepository,
  purchaseRequestItemRepository,
  productRepository,
  warehouseRepository,
  stockRepository,
  hubClient,
});

module.exports = {
  productService,
  warehouseService,
  stockService,
  purchaseRequestService,
  hubClient,
};

