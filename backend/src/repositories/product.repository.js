class ProductRepository {
  constructor({ Product }) {
    this.Product = Product;
  }

  findAll(options = {}) {
    return this.Product.findAll(options);
  }

  findById(id, options = {}) {
    return this.Product.findByPk(id, options);
  }

  findBySku(sku, options = {}) {
    return this.Product.findOne({ where: { sku }, ...options });
  }

  create(data, options = {}) {
    return this.Product.create(data, options);
  }

  update(id, data, options = {}) {
    return this.Product.update(data, { where: { id }, ...options });
  }

  delete(id, options = {}) {
    return this.Product.destroy({ where: { id }, ...options });
  }
}

module.exports = ProductRepository;

