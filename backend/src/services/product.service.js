class ProductService {
  constructor({ productRepository }) {
    this.productRepository = productRepository;
  }

  list(options = {}) {
    return this.productRepository.findAll(options);
  }

  async getById(id, options = {}) {
    const product = await this.productRepository.findById(id, options);
    if (!product) {
      throw new Error('Product not found');
    }

    return product;
  }

  create(data, options = {}) {
    return this.productRepository.create(data, options);
  }

  async update(id, data, options = {}) {
    await this.getById(id, options);
    await this.productRepository.update(id, data, options);
    return this.getById(id, options);
  }

  async delete(id, options = {}) {
    await this.getById(id, options);
    return this.productRepository.delete(id, options);
  }
}

module.exports = ProductService;

