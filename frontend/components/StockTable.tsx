"use client";

import type { StockRow } from "../types/inventory";

export default function StockTable({ stocks }: { stocks: StockRow[] }) {
  if (!stocks.length) {
    return (
      <div className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-neutral-900">Stock Dashboard</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Belum ada data stok. Tambahkan melalui webhook atau purchase request.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-neutral-900">Stock Dashboard</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-3 py-2">Product</th>
              <th className="px-3 py-2">SKU</th>
              <th className="px-3 py-2">Warehouse</th>
              <th className="px-3 py-2 text-right">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock) => (
              <tr key={stock.id} className="border-b last:border-b-0">
                <td className="px-3 py-2 font-medium text-neutral-900">{stock.Product?.name ?? "-"}</td>
                <td className="px-3 py-2 text-neutral-600">{stock.Product?.sku ?? "-"}</td>
                <td className="px-3 py-2 text-neutral-600">{stock.Warehouse?.name ?? "-"}</td>
                <td className="px-3 py-2 text-right font-semibold text-neutral-900">{stock.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

