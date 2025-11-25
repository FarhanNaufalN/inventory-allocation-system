import { appConfig } from "../config/env";
import { createHttpClient } from "../lib/httpClient";
import PurchaseRequestRepository from "../repositories/purchaseRequest.repository";
import PurchaseRequestService from "../services/purchaseRequest.service";

const httpClient = createHttpClient({
  baseUrl: appConfig.apiBaseUrl,
  defaultInit: {
    cache: "no-store",
  },
});

const purchaseRequestRepository = new PurchaseRequestRepository(httpClient);
const purchaseRequestService = new PurchaseRequestService(
  purchaseRequestRepository
);

export const clientContainer = {
  purchaseRequestService,
};


