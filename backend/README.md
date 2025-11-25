# Backend – Foom Inventory System

API untuk Inventory Allocation System (Express + Sequelize + PostgreSQL).

## 1. Setup & Menjalankan

```bash
cd backend
cp .env.example .env
npm install
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
npm run dev
```

Secara default API berjalan di `http://localhost:4000`.

## 2. Environment Variables

Contoh `.env.example`:

```
PORT=4000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=foom_inventory
DB_USERNAME=postgres
DB_PASSWORD=postgres
HUB_FOOM_BASE_URL=https://hub.foomid.id
HUB_FOOM_PURCHASE_REQUEST_PATH=/api/purchase-request
HUB_FOOM_API_KEY= # optional
HUB_FOOM_TIMEOUT=10000
```

`config/config.js` sudah membaca variable di atas untuk Sequelize.

## 3. Struktur Folder

- `src/app.js` – bootstrap Express + route mounting.
- `src/database` – migrations, models, seeders (Sequelize CLI).
- `src/repositories` – akses data per entity.
- `src/services` – business logic (PurchaseRequest, Product, Stock, Hub integration).
- `src/controllers` – terima request & panggil service.
- `src/routes` – definisi endpoint Express.
- `src/docs/openapi.json` – dokumentasi Swagger/OpenAPI.

## 4. Endpoint Utama

| Method | Path | Deskripsi |
| --- | --- | --- |
| GET | `/api/products` | List produk |
| GET | `/api/stocks` | List stok gabungan Product + Warehouse |
| GET | `/api/purchase/request` | List PR |
| GET | `/api/purchase/request/:id` | Detail PR |
| POST | `/api/purchase/request` | Buat PR (status default `draft`, item otomatis ke tabel detail) |
| PUT | `/api/purchase/request/:id` | Update PR (hanya saat status DRAFT). Jika status berubah ke `pending`, otomatis call `hub.foomid.id`. |
| DELETE | `/api/purchase/request/:id` | Hapus PR (hanya saat status DRAFT) |
| POST | `/api/webhook/receive-stock` | Webhook vendor – update stok berdasarkan reference PR |

### Flow intinya

1. **Create Purchase Request** – status default `draft`, items disimpan di `purchase_request_items`.  
2. **Update ke `pending`** – service memanggil API `hub.foomid.id` (payload referensi PR+items). Jika request gagal, transaksi dibatalkan.  
3. **Webhook Receive Stock** – vendor kirim referensi + SKU. Sistem:
   - Cek PR berdasarkan reference, ambil `warehouse_id`.
   - Skip jika status sudah `completed`.
   - Tambah stok di gudang terkait, status PR → `completed`.
4. **Delete PR** – hanya jika status masih `draft`.

## 5. Seeder Sample

`npx sequelize-cli db:seed:all` mengisi:
- Warehouse: Jakarta Main Warehouse, Surabaya Hub.
- Product: Icy Mint, Tropical Burst, Berry Chill.
- Stock awal multi-gudang.
- Purchase Request: PR00001 (draft, Jakarta) & PR00002 (pending, Surabaya) beserta items.

Seeder memudahkan demo cepat untuk endpoint list/detail webhook.

## 6. Swagger / OpenAPI

File: `src/docs/openapi.json`. Bisa diload via tools seperti Swagger UI VSCode extension, Postman, atau host manual (misal pakai `swagger-ui-express` nanti).

## 7. Testing Manual

1. **GET /api/products** – pastikan data dari seeder muncul.  
2. **POST /api/purchase/request** – buat PR baru dengan items.  
3. **PUT /api/purchase/request/:id** – ubah status ke `pending`, cek log request ke hub.foomid (atau ganti base URL ke mock server untuk tes).  
4. **POST /api/webhook/receive-stock** – kirim payload:
   ```json
   {
     "data": {
       "reference": "PR00001",
       "details": [
         { "sku_barcode": "ICYMINT", "qty": 100 }
       ]
     }
   }
   ```
   Stok gudang sesuai PR bertambah, status otomatis `completed`.

## 8. Possible Improvements

- Simpan `hub_sync_status` + retry queue untuk integrasi hub.foomid.  
- Tambah authentication (JWT) untuk endpoint CRUD.  
- Implementasi Swagger UI route built-in (`/docs`).  
- Unit / integration test untuk service dan controller.  
- Observability (structured logging, log aggregator, tracing).

