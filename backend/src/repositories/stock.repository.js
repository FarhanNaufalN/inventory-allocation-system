class StockRepository {
  constructor({ Stock, Product, Warehouse }) {
    this.Stock = Stock;
    this.Product = Product;
    this.Warehouse = Warehouse;
  }

  findAll(options = {}) {
    return this.Stock.findAll(options);
  }

  findById(id, options = {}) {
    return this.Stock.findByPk(id, options);
  }

  findByWarehouseAndProduct({ warehouse_id, product_id }, options = {}) {
    return this.Stock.findOne({
      where: { warehouse_id, product_id },
      ...options,
    });
  }

  create(data, options = {}) {
    return this.Stock.create(data, options);
  }

  update(id, data, options = {}) {
    return this.Stock.update(data, { where: { id }, ...options });
  }

  findDetailedList(options = {}) {
    return this.Stock.findAll({
      include: [
        { model: this.Product, attributes: ['id', 'name', 'sku'] },
        { model: this.Warehouse, attributes: ['id', 'name'] },
      ],
      order: [
        [this.Warehouse, 'name', 'ASC'],
        [this.Product, 'name', 'ASC'],
      ],
      ...options,
    });
  }

  upsert(data, options = {}) {
    return this.Stock.upsert(data, options);
  }

  delete(id, options = {}) {
    return this.Stock.destroy({ where: { id }, ...options });
  }
}

module.exports = StockRepository;

