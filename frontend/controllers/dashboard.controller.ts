import { serverContainer } from "../container/server";

export async function getDashboardViewModel() {
  return serverContainer.inventoryService.fetchDashboard();
}


