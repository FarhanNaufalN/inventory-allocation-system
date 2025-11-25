import type { HttpClient } from "../lib/httpClient";
import type {
  ApiSuccessResponse,
  Product,
  PurchaseRequest,
  StockRow,
  Warehouse,
} from "../types/inventory";

export class InventoryRepository {
  constructor(private readonly httpClient: HttpClient) {}

  getStocks() {
    return this.httpClient.get<ApiSuccessResponse<StockRow[]>>("/stocks");
  }

  getProducts() {
    return this.httpClient.get<ApiSuccessResponse<Product[]>>("/products");
  }

  getWarehouses() {
    return this.httpClient.get<ApiSuccessResponse<Warehouse[]>>("/warehouses");
  }

  getPurchaseRequests() {
    return this.httpClient.get<ApiSuccessResponse<PurchaseRequest[]>>(
      "/purchase/request"
    );
  }
}

export default InventoryRepository;


