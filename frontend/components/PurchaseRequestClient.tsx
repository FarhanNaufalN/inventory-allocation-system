"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { usePurchaseRequestActions } from "../hooks/usePurchaseRequestActions";
import type {
  Product,
  PurchaseRequest,
  Warehouse,
  PurchaseRequestStatus,
  PurchaseRequestFormItem,
} from "../types/inventory";

type AlertState = { type: "success" | "error"; message: string } | null;

const DEFAULT_VENDOR = "PT FOOM LAB GLOBAL";

export default function PurchaseRequestClient({
  purchaseRequests,
  products,
  warehouses,
}: {
  purchaseRequests: PurchaseRequest[];
  products: Product[];
  warehouses: Warehouse[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [alert, setAlert] = useState<AlertState>(null);
  const { createPurchaseRequest, updatePurchaseRequestStatus, deletePurchaseRequest } =
    usePurchaseRequestActions();

  const [selectedId, setSelectedId] = useState<number | null>(
    purchaseRequests[0]?.id ?? null
  );

  const [form, setForm] = useState({
    reference: "",
    vendor: DEFAULT_VENDOR,
    warehouse_id: warehouses[0]?.id ?? 0,
  });

  const [items, setItems] = useState<PurchaseRequestFormItem[]>([
    { product_id: products[0]?.id ?? 0, quantity: 0 },
  ]);

  const selectedPR = useMemo(
    () => purchaseRequests.find((pr) => pr.id === selectedId) ?? null,
    [purchaseRequests, selectedId]
  );

  const handleAlert = (type: "success" | "error", message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4000);
  };

  const handleItemChange = (
    index: number,
    field: "product_id" | "quantity",
    value: string
  ) => {
    setItems((prev) => {
      const next = [...prev];
      next[index] = {
        ...next[index],
        [field]:
          field === "quantity" ? Number(value) || 0 : Number(value) || 0,
      };
      return next;
    });
  };

  const addItemRow = () => {
    setItems((prev) => [...prev, { product_id: products[0]?.id ?? 0, quantity: 0 }]);
  };

  const removeItemRow = (index: number) => {
    if (items.length === 1) return;
    setItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCreate = async () => {
    if (!form.reference.trim()) {
      handleAlert("error", "Reference wajib diisi.");
      return;
    }

    if (!form.warehouse_id) {
      handleAlert("error", "Pilih warehouse terlebih dahulu.");
      return;
    }

    if (!items.every((item) => item.product_id && item.quantity > 0)) {
      handleAlert("error", "Semua item harus memiliki produk dan quantity > 0.");
      return;
    }

    try {
      await createPurchaseRequest({
        ...form,
        items,
      });
      handleAlert("success", "Purchase request berhasil dibuat.");
      setForm({
        reference: "",
        vendor: DEFAULT_VENDOR,
        warehouse_id: warehouses[0]?.id ?? 0,
      });
      setItems([{ product_id: products[0]?.id ?? 0, quantity: 0 }]);
      startTransition(() => router.refresh());
    } catch (error) {
      handleAlert("error", (error as Error).message);
    }
  };

  const handleUpdateStatus = async (status: PurchaseRequestStatus) => {
    if (!selectedPR) return;
    try {
      await updatePurchaseRequestStatus(selectedPR.id, status);
      handleAlert("success", `Status PR ${selectedPR.reference} diubah ke ${status.toUpperCase()}.`);
      startTransition(() => router.refresh());
    } catch (error) {
      handleAlert("error", (error as Error).message);
    }
  };

  const handleDelete = async () => {
    if (!selectedPR) return;
    try {
      await deletePurchaseRequest(selectedPR.id);
      handleAlert("success", `PR ${selectedPR.reference} berhasil dihapus.`);
      startTransition(() => router.refresh());
    } catch (error) {
      handleAlert("error", (error as Error).message);
    }
  };

  const formatDate = (value?: string) => {
    if (!value) return "-";
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  };

  return (
    <section className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="flex-1">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">Purchase Request List</h2>
            {isPending && <span className="text-xs text-neutral-500">Refreshing...</span>}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase tracking-wide text-neutral-500">
                  <th className="px-3 py-2">Reference</th>
                  <th className="px-3 py-2">Vendor</th>
                  <th className="px-3 py-2">Warehouse</th>
                  <th className="px-3 py-2 text-center">Status</th>
                  <th className="px-3 py-2 text-right">Qty Total</th>
                </tr>
              </thead>
              <tbody>
                {purchaseRequests.map((pr) => {
                  const total =
                    pr.PurchaseRequestItems?.reduce((acc, item) => acc + item.quantity, 0) ?? 0;
                  return (
                    <tr
                      key={pr.id}
                      className={`cursor-pointer border-b last:border-b-0 hover:bg-neutral-50 ${
                        pr.id === selectedId ? "bg-neutral-100" : ""
                      }`}
                      onClick={() => setSelectedId(pr.id)}
                    >
                      <td className="px-3 py-2 font-medium text-neutral-900">{pr.reference}</td>
                      <td className="px-3 py-2 text-neutral-600">{pr.vendor}</td>
                      <td className="px-3 py-2 text-neutral-600">{pr.Warehouse?.name ?? "-"}</td>
                      <td className="px-3 py-2 text-center">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-semibold uppercase ${
                            pr.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : pr.status === "pending"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {pr.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right font-semibold text-neutral-900">{total}</td>
                    </tr>
                  );
                })}
                {!purchaseRequests.length && (
                  <tr>
                    <td className="px-3 py-4 text-sm text-neutral-500" colSpan={5}>
                      Belum ada purchase request.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="rounded-md border border-neutral-200 p-4">
            <h3 className="text-base font-semibold text-neutral-900">Detail & Actions</h3>
            {selectedPR ? (
              <div className="mt-3 space-y-3 text-sm">
                <p>
                  <span className="font-medium text-neutral-700">Reference:</span>{" "}
                  {selectedPR.reference}
                </p>
                <p>
                  <span className="font-medium text-neutral-700">Vendor:</span> {selectedPR.vendor}
                </p>
                <p>
                  <span className="font-medium text-neutral-700">Warehouse:</span>{" "}
                  {selectedPR.Warehouse?.name ?? "-"}
                </p>
                <p>
                  <span className="font-medium text-neutral-700">Status:</span>{" "}
                  {selectedPR.status.toUpperCase()}
                </p>
                <p>
                  <span className="font-medium text-neutral-700">Created:</span>{" "}
                  {formatDate(selectedPR.createdAt)}
                </p>
                <div>
                  <p className="font-medium text-neutral-700">Items</p>
                  {selectedPR.PurchaseRequestItems && selectedPR.PurchaseRequestItems.length ? (
                    <ul className="mt-1 space-y-1">
                      {selectedPR.PurchaseRequestItems.map((item) => (
                        <li key={item.id} className="flex justify-between rounded bg-neutral-50 px-2 py-1">
                          <span>{item.Product?.name ?? "Unknown"}</span>
                          <span className="font-semibold">x{item.quantity}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-sm text-neutral-500">Tidak ada item.</p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleUpdateStatus("pending")}
                    className="rounded bg-amber-500 px-3 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-50"
                    disabled={selectedPR.status !== "draft"}
                  >
                    Mark Pending
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdateStatus("completed")}
                    className="rounded bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    disabled={selectedPR.status === "completed"}
                  >
                    Mark Completed
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="rounded bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    disabled={selectedPR.status !== "draft"}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-neutral-500">Pilih purchase request untuk melihat detail.</p>
            )}
          </div>

          <div className="rounded-md border border-neutral-200 p-4">
            <h3 className="text-base font-semibold text-neutral-900">Create Purchase Request</h3>
            {alert && (
              <div
                className={`mt-3 rounded-md px-3 py-2 text-sm ${
                  alert.type === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {alert.message}
              </div>
            )}
            <div className="mt-3 space-y-3">
              <label className="block text-sm">
                <span className="text-neutral-600">Reference</span>
                <input
                  type="text"
                  value={form.reference}
                  onChange={(e) => setForm({ ...form, reference: e.target.value })}
                  className="mt-1 w-full rounded border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
                  placeholder="PR00010"
                />
              </label>
              <label className="block text-sm">
                <span className="text-neutral-600">Vendor</span>
                <input
                  type="text"
                  value={form.vendor}
                  onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                  className="mt-1 w-full rounded border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
                />
              </label>
              <label className="block text-sm">
                <span className="text-neutral-600">Warehouse</span>
                <select
                  value={form.warehouse_id}
                  onChange={(e) => setForm({ ...form, warehouse_id: Number(e.target.value) })}
                  className="mt-1 w-full rounded border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
                >
                  {warehouses.map((warehouse) => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name}
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-700">Items</span>
                  <button
                    type="button"
                    onClick={addItemRow}
                    className="text-sm font-semibold text-blue-600 hover:underline"
                  >
                    + Add Item
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex gap-2">
                      <select
                        value={item.product_id}
                        onChange={(e) => handleItemChange(idx, "product_id", e.target.value)}
                        className="w-2/3 rounded border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
                      >
                        {products.map((product) => (
                          <option key={product.id} value={product.id}>
                            {product.name} ({product.sku})
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(idx, "quantity", e.target.value)}
                        className="w-1/3 rounded border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        className="rounded border border-red-200 px-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-40"
                        onClick={() => removeItemRow(idx)}
                        disabled={items.length === 1}
                      >
                        x
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCreate}
                className="w-full rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Create Purchase Request
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

