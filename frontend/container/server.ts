import { appConfig } from "../config/env";
import { createHttpClient } from "../lib/httpClient";
import InventoryRepository from "../repositories/inventory.repository";
import InventoryService from "../services/inventory.service";

const httpClient = createHttpClient({
  baseUrl: appConfig.apiBaseUrl,
  defaultInit: {
    cache: "no-store",
  },
});

const inventoryRepository = new InventoryRepository(httpClient);
const inventoryService = new InventoryService(inventoryRepository);

export const serverContainer = {
  inventoryService,
};


