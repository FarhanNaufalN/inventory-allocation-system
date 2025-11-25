class WarehouseService {
  constructor({ warehouseRepository }) {
    this.warehouseRepository = warehouseRepository;
  }

  list(options = {}) {
    return this.warehouseRepository.findAll(options);
  }
}

module.exports = WarehouseService;

