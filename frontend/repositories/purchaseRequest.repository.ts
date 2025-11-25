import type { HttpClient } from "../lib/httpClient";
import type {
  ApiEmptyResponse,
  ApiSuccessResponse,
  CreatePurchaseRequestPayload,
  PurchaseRequest,
  UpdatePurchaseRequestPayload,
} from "../types/inventory";

export class PurchaseRequestRepository {
  constructor(private readonly httpClient: HttpClient) {}

  create(payload: CreatePurchaseRequestPayload) {
    return this.httpClient.mutate<ApiSuccessResponse<PurchaseRequest>>(
      "/purchase/request",
      "POST",
      payload
    );
  }

  update(id: number, payload: UpdatePurchaseRequestPayload) {
    return this.httpClient.mutate<ApiSuccessResponse<PurchaseRequest>>(
      `/purchase/request/${id}`,
      "PUT",
      payload
    );
  }

  delete(id: number) {
    return this.httpClient.mutate<ApiEmptyResponse>(
      `/purchase/request/${id}`,
      "DELETE"
    );
  }
}

export default PurchaseRequestRepository;


