import PurchaseRequestClient from "../components/PurchaseRequestClient";
import StockTable from "../components/StockTable";
import { getDashboardViewModel } from "../controllers/dashboard.controller";

export default async function Home() {
  const { stocks, purchaseRequests, products, warehouses } =
    await getDashboardViewModel();

  return (
    <main className="min-h-screen bg-neutral-100 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header>
          <h1 className="text-2xl font-semibold text-neutral-900">
            Inventory Allocation Dashboard
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Monitor stok gudang, kelola purchase request.
          </p>
        </header>

        <StockTable stocks={stocks} />

        <PurchaseRequestClient
          purchaseRequests={purchaseRequests}
          products={products}
          warehouses={warehouses}
        />
      </div>
    </main>
  );
}
