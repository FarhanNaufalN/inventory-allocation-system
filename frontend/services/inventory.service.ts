import type InventoryRepository from "../repositories/inventory.repository";
import type { DashboardViewModel, Product, PurchaseRequest, StockRow, Warehouse } from "../types/inventory";

const unwrap = <T>(payload: { data?: T } | undefined, fallback: T): T =>
  payload?.data ?? fallback;

export class InventoryService {
  constructor(private readonly inventoryRepository: InventoryRepository) {}

  async fetchDashboard(): Promise<DashboardViewModel> {
    const [stocks, purchaseRequests, products, warehouses] = await Promise.all([
      this.inventoryRepository.getStocks(),
      this.inventoryRepository.getPurchaseRequests(),
      this.inventoryRepository.getProducts(),
      this.inventoryRepository.getWarehouses(),
    ]);

    return {
      stocks: unwrap<StockRow[]>(stocks, []),
      purchaseRequests: unwrap<PurchaseRequest[]>(purchaseRequests, []),
      products: unwrap<Product[]>(products, []),
      warehouses: unwrap<Warehouse[]>(warehouses, []),
    };
  }
}

export default InventoryService;


