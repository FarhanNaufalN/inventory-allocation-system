"use client";

import { useCallback } from "react";
import { clientContainer } from "../container/client";
import type {
  CreatePurchaseRequestPayload,
  PurchaseRequestStatus,
} from "../types/inventory";

export function usePurchaseRequestActions() {
  const { purchaseRequestService } = clientContainer;

  const createPurchaseRequest = useCallback(
    (payload: CreatePurchaseRequestPayload) =>
      purchaseRequestService.create(payload),
    [purchaseRequestService]
  );

  const updatePurchaseRequestStatus = useCallback(
    (id: number, status: PurchaseRequestStatus) =>
      purchaseRequestService.updateStatus(id, status),
    [purchaseRequestService]
  );

  const deletePurchaseRequest = useCallback(
    (id: number) => purchaseRequestService.delete(id),
    [purchaseRequestService]
  );

  return {
    createPurchaseRequest,
    updatePurchaseRequestStatus,
    deletePurchaseRequest,
  };
}


