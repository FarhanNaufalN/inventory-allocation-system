class StockService {
  constructor({ stockRepository }) {
    this.stockRepository = stockRepository;
  }

  list(options = {}) {
    return this.stockRepository.findDetailedList(options);
  }
}

module.exports = StockService;

