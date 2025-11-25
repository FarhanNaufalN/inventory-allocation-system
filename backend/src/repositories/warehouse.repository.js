class WarehouseRepository {
  constructor({ Warehouse }) {
    this.Warehouse = Warehouse;
  }

  findAll(options = {}) {
    return this.Warehouse.findAll(options);
  }

  findById(id, options = {}) {
    return this.Warehouse.findByPk(id, options);
  }

  create(data, options = {}) {
    return this.Warehouse.create(data, options);
  }

  update(id, data, options = {}) {
    return this.Warehouse.update(data, { where: { id }, ...options });
  }

  delete(id, options = {}) {
    return this.Warehouse.destroy({ where: { id }, ...options });
  }
}

module.exports = WarehouseRepository;

