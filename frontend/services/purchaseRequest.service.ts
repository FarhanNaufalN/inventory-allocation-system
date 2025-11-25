import type PurchaseRequestRepository from "../repositories/purchaseRequest.repository";
import type {
  CreatePurchaseRequestPayload,
  PurchaseRequestStatus,
  UpdatePurchaseRequestPayload,
} from "../types/inventory";

export class PurchaseRequestService {
  constructor(
    private readonly purchaseRequestRepository: PurchaseRequestRepository
  ) {}

  async create(payload: CreatePurchaseRequestPayload) {
    const response = await this.purchaseRequestRepository.create(payload);
    return response.data;
  }

  async update(id: number, payload: UpdatePurchaseRequestPayload) {
    const response = await this.purchaseRequestRepository.update(id, payload);
    return response.data;
  }

  async updateStatus(id: number, status: PurchaseRequestStatus) {
    return this.update(id, { status });
  }

  async delete(id: number) {
    await this.purchaseRequestRepository.delete(id);
  }
}

export default PurchaseRequestService;


