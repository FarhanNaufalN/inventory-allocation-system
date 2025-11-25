const DEFAULT_VENDOR = 'PT FOOM LAB GLOBAL';

class PurchaseRequestService {
  constructor({
    sequelize,
    purchaseRequestRepository,
    purchaseRequestItemRepository,
    productRepository,
    warehouseRepository,
    stockRepository,
    hubClient,
  }) {
    this.sequelize = sequelize;
    this.purchaseRequestRepository = purchaseRequestRepository;
    this.purchaseRequestItemRepository = purchaseRequestItemRepository;
    this.productRepository = productRepository;
    this.warehouseRepository = warehouseRepository;
    this.stockRepository = stockRepository;
    this.hubClient = hubClient;
  }

  list(options = {}) {
    return this.purchaseRequestRepository.findDetailedList({
      order: [['createdAt', 'DESC']],
      ...options,
    });
  }

  async getById(id, options = {}) {
    const purchaseRequest = await this.purchaseRequestRepository.findDetailedById(id, options);

    if (!purchaseRequest) {
      throw new Error('Purchase request not found');
    }

    return purchaseRequest;
  }

  async create(payload) {
    const { reference, warehouse_id, vendor = DEFAULT_VENDOR, status = 'draft' } = payload;
    const items = Array.isArray(payload.items) ? payload.items : [];

    await this.ensureWarehouseExists(warehouse_id);

    return this.sequelize.transaction(async (transaction) => {
      const purchaseRequest = await this.purchaseRequestRepository.create(
        { reference, warehouse_id, vendor, status },
        { transaction }
      );

      if (items.length) {
        await this.purchaseRequestItemRepository.bulkCreate(
          items.map((item) => ({
            purchase_request_id: purchaseRequest.id,
            product_id: item.product_id,
            quantity: item.quantity,
          })),
          { transaction }
        );
      }

      return this.getById(purchaseRequest.id, { transaction });
    });
  }

  async update(id, payload) {
    const purchaseRequest = await this.getById(id);

    if (purchaseRequest.status !== 'draft') {
      throw new Error('Only DRAFT purchase requests can be updated');
    }

    const { items, ...requestData } = payload;
    const shouldNotifyHub =
      typeof requestData.status === 'string' &&
      requestData.status.toLowerCase() === 'pending' &&
      purchaseRequest.status !== 'pending';

    return this.sequelize.transaction(async (transaction) => {
      if (requestData.warehouse_id) {
        await this.ensureWarehouseExists(requestData.warehouse_id);
      }

      if (Object.keys(requestData).length) {
        await this.purchaseRequestRepository.update(id, requestData, { transaction });
      }

      if (Array.isArray(items)) {
        await this.purchaseRequestItemRepository.deleteByPurchaseRequestId(id, { transaction });

        if (items.length) {
          await this.purchaseRequestItemRepository.bulkCreate(
            items.map((item) => ({
              purchase_request_id: id,
              product_id: item.product_id,
              quantity: item.quantity,
            })),
            { transaction }
          );
        }
      }

      const updatedRequest = await this.getById(id, { transaction });

      if (shouldNotifyHub && this.hubClient) {
        await this.hubClient.notifyPurchaseRequest(updatedRequest);
      }

      return updatedRequest;
    });
  }

  async delete(id) {
    const purchaseRequest = await this.getById(id);

    if (purchaseRequest.status !== 'draft') {
      throw new Error('Only DRAFT purchase requests can be deleted');
    }

    return this.purchaseRequestRepository.delete(id);
  }

  async handleReceiveStockWebhook(payload) {
    const { reference, details = [] } = payload.data || payload;

    const purchaseRequest = await this.purchaseRequestRepository.findDetailedByReference(reference);

    if (!purchaseRequest) {
      const error = new Error('Purchase request not found');
      error.statusCode = 404;
      throw error;
    }

    if (purchaseRequest.status === 'completed') {
      return purchaseRequest;
    }

    if (!details.length) {
      throw new Error('Webhook payload missing details');
    }

    return this.sequelize.transaction(async (transaction) => {
      for (const detail of details) {
        const product = await this.productRepository.findBySku(detail.sku_barcode, { transaction });

        if (!product) {
          continue;
        }

        const quantity = Number(detail.qty) || 0;

        if (quantity <= 0) {
          continue;
        }

        const existingStock = await this.stockRepository.findByWarehouseAndProduct(
          {
            warehouse_id: purchaseRequest.warehouse_id,
            product_id: product.id,
          },
          { transaction }
        );

        if (existingStock) {
          await this.stockRepository.update(
            existingStock.id,
            { quantity: existingStock.quantity + quantity },
            { transaction }
          );
        } else {
          await this.stockRepository.create(
            {
              warehouse_id: purchaseRequest.warehouse_id,
              product_id: product.id,
              quantity,
            },
            { transaction }
          );
        }
      }

      await this.purchaseRequestRepository.update(
        purchaseRequest.id,
        { status: 'completed' },
        { transaction }
      );

      return this.getById(purchaseRequest.id, { transaction });
    });
  }

  async ensureWarehouseExists(id) {
    const warehouse = await this.warehouseRepository.findById(id);
    if (!warehouse) {
      throw new Error('Warehouse not found');
    }
  }
}

module.exports = PurchaseRequestService;

