# Frontend – Foom Inventory Allocation

Dashboard Next.js (App Router) untuk menampilkan stok produk, daftar purchase request (PR), sekaligus melakukan perencanaan PR.

## REQUIREMENT

- Node.js 20+
- Backend API aktif di `http://localhost:4000/api` (atau disesuaikan saja)

## Variabel Lingkungan

Buat `.env.local` lalu isikan:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

Nilai ini dipakai seluruh layer HTTP client ketika memanggil endpoint (stocks, products, warehouses, purchase requests).

## Menjalankan Aplikasi

Instal dependensi dan jalankan dev server:

```bash
npm install
npm run dev
# buka http://localhost:3000
```

Cek lint:

```bash
npm run lint
```

## Fitur

- **Stock dashboard** – tabel Product, SKU, Warehouse, Quantity.
- **Purchase request list** – daftar PR dengan reference, vendor, gudang, status badge, total kuantitas, serta panel detail.
- **Purchase request actions** – tombol mark pending/completed (mengikuti rule backend & webhook) dan delete DRAFT.
- **Form dinamis** – pilih warehouse & product, tambah/hapus baris item, validasi sederhana + toast error/success.
- **Clean architecture** – route `app/page.tsx` memakai controller server, container, hook client, dan HttpClient reusable.

## Struktur Folder

```
app/                      # Route Next.js (SSR)
components/               # Komponen presentasi (StockTable, PurchaseRequestClient)
config/                   # Helper env
container/server|client   # Pengkabelan dependency (services/hooks)
controllers/              # Server action penyedia view model
hooks/                    # Hook client (usePurchaseRequestActions)
lib/                      # HttpClient
repositories/             # Definisi panggilan REST
services/                 # Logika domain di atas repository
types/                    # DTO / tipe gabungan
```

## Alur Data

1. `app/page.tsx` memanggil `getDashboardViewModel()` (controller server) untuk mengambil stok, PR, produk, warehouse via service + repository.
2. `PurchaseRequestClient` menerima data tersebut lalu memakai `usePurchaseRequestActions()` untuk create/update/delete.
3. Aksi kirim ke backend via repository bertipe jelas; eror ditampilkan sebagai toast melalui helper `handleAlert`.

## Desain

- **Dependency injection via container** menjaga service mudah di-test sekaligus sejajar dengan struktur backend.
- **Single page dashboard** memudahkan reviewer melihat flow planning → webhook tanpa navigasi tambahan.
- **Validasi** (reference wajib, warehouse dipilih, quantity > 0) mengurangi roundtrip eror ke backend.

## Pengembangan Lanjutan

- Integrasi SWR/React Query untuk cache & realtime update.
- Pisahkan halaman detail PR ke route tersendiri (URL param).
- Tambah pengujian otomatis (React Testing Library, Playwright e2e).
- Tingkatkan aksesibilitas: fokus keyboard, label ARIA, dsb.

## Catatan Backend

Frontend ini bergantung pada endpoint yang dijelaskan di `backend/src/docs/openapi.json` (products, stocks, PR, webhook). Pastikan backend sudah di-seed dan berjalan sebelum menggunakan UI.***
