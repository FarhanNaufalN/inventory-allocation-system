export type ApiSuccessResponse<T> = {
  success: true;
  data: T;
  message?: string;
};

export type ApiEmptyResponse = {
  success: true;
  message?: string;
};

export type Product = {
  id: number;
  name: string;
  sku: string;
};

export type Warehouse = {
  id: number;
  name: string;
};

export type StockRow = {
  id: number;
  product_id: number;
  warehouse_id: number;
  quantity: number;
  Product?: Product;
  Warehouse?: Warehouse;
};

export type PurchaseRequestItem = {
  id: number;
  purchase_request_id: number;
  product_id: number;
  quantity: number;
  Product?: Product;
};

export type PurchaseRequestStatus = "draft" | "pending" | "completed";

export type PurchaseRequest = {
  id: number;
  reference: string;
  vendor: string;
  status: PurchaseRequestStatus;
  warehouse_id: number;
  warehouse?: Warehouse;
  Warehouse?: Warehouse;
  PurchaseRequestItems?: PurchaseRequestItem[];
  createdAt?: string;
};

export type PurchaseRequestFormItem = {
  product_id: number;
  quantity: number;
};

export type CreatePurchaseRequestPayload = {
  reference: string;
  vendor: string;
  warehouse_id: number;
  items: PurchaseRequestFormItem[];
};

export type UpdatePurchaseRequestPayload = Partial<{
  reference: string;
  vendor: string;
  warehouse_id: number;
  status: PurchaseRequestStatus;
  items: PurchaseRequestFormItem[];
}>;

export type DashboardViewModel = {
  stocks: StockRow[];
  purchaseRequests: PurchaseRequest[];
  products: Product[];
  warehouses: Warehouse[];
};


