class PurchaseRequestItemRepository {
  constructor({ PurchaseRequestItem }) {
    this.PurchaseRequestItem = PurchaseRequestItem;
  }

  findAll(options = {}) {
    return this.PurchaseRequestItem.findAll(options);
  }

  findById(id, options = {}) {
    return this.PurchaseRequestItem.findByPk(id, options);
  }

  findByPurchaseRequestId(purchaseRequestId, options = {}) {
    return this.PurchaseRequestItem.findAll({
      where: { purchase_request_id: purchaseRequestId },
      ...options,
    });
  }

  deleteByPurchaseRequestId(purchaseRequestId, options = {}) {
    return this.PurchaseRequestItem.destroy({
      where: { purchase_request_id: purchaseRequestId },
      ...options,
    });
  }

  bulkCreate(items, options = {}) {
    return this.PurchaseRequestItem.bulkCreate(items, options);
  }

  create(data, options = {}) {
    return this.PurchaseRequestItem.create(data, options);
  }

  update(id, data, options = {}) {
    return this.PurchaseRequestItem.update(data, { where: { id }, ...options });
  }

  delete(id, options = {}) {
    return this.PurchaseRequestItem.destroy({ where: { id }, ...options });
  }
}

module.exports = PurchaseRequestItemRepository;

