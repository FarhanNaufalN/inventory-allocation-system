class PurchaseRequestRepository {
  constructor({ PurchaseRequest, PurchaseRequestItem, Product, Warehouse }) {
    this.PurchaseRequest = PurchaseRequest;
    this.PurchaseRequestItem = PurchaseRequestItem;
    this.Product = Product;
    this.Warehouse = Warehouse;
  }

  defaultInclude() {
    return [
      {
        model: this.PurchaseRequestItem,
        include: [{ model: this.Product }],
      },
      {
        model: this.Warehouse,
      },
    ];
  }

  findAll(options = {}) {
    return this.PurchaseRequest.findAll(options);
  }

  findById(id, options = {}) {
    return this.PurchaseRequest.findByPk(id, options);
  }

  findByReference(reference, options = {}) {
    return this.PurchaseRequest.findOne({ where: { reference }, ...options });
  }

  findDetailedList(options = {}) {
    return this.PurchaseRequest.findAll({
      include: this.defaultInclude(),
      ...options,
    });
  }

  findDetailedById(id, options = {}) {
    return this.PurchaseRequest.findByPk(id, {
      include: this.defaultInclude(),
      ...options,
    });
  }

  findDetailedByReference(reference, options = {}) {
    return this.PurchaseRequest.findOne({
      where: { reference },
      include: this.defaultInclude(),
      ...options,
    });
  }

  create(data, options = {}) {
    return this.PurchaseRequest.create(data, options);
  }

  update(id, data, options = {}) {
    return this.PurchaseRequest.update(data, { where: { id }, ...options });
  }

  delete(id, options = {}) {
    return this.PurchaseRequest.destroy({ where: { id }, ...options });
  }
}

module.exports = PurchaseRequestRepository;

