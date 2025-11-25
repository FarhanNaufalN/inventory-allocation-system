# Inventory Allocation System (Express + Next.js)

Proyek ini membangun sistem Inventory Allocation. Fitur Backendnya (ACID transaction, webhook, integrasi hub.foomid), sementara frontend menampilkan dashboard stok sekaligus form purchase request.

- `backend/` – Express.js + Sequelize + PostgreSQL
- `frontend/` – Next.js (App Router)

> Detail lengkap tersedia pada README masing-masing folder.

---

## 1. Prasyarat

- Node.js 20+
- PostgreSQL
- Ngrok (atau reverse proxy lain) bila ingin menerima webhook hub.foomid.id

## 2. Cara Cepat Menjalankan

```bash
# Backend
cd backend
cp .env.example .env
npm install
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
npm run dev  # http://localhost:4000

# Frontend (terminal baru)
cd frontend
npm install
npm run dev  # http://localhost:3000
```

- Pastikan `NEXT_PUBLIC_API_BASE_URL` di frontend mengarah ke backend (`http://localhost:4000/api`).
- Untuk webhook, jalankan `ngrok http 4000` lalu set URL tersebut di portal hub.foomid.

## 3. Struktur Repo

```
backend/
  src/
    app.js
    routes/ → controllers/ → services/ → repositories/ → database/
    docs/openapi.json
  README.md

frontend/
  app/
  components/
  container/ (server & client DI)
  controllers/, services/, repositories/, hooks/
  README.md
```

## 4. Sorotan Fitur Backendnya

- CRUD Purchase Request + detail item.
- Transaksi ACID (Sequelize `transaction`) untuk create/update/delete PR dan webhook.
- Integrasi keluar ke `hub.foomid.id` ketika status PR berubah ke `pending` (`services/hubFoom.service.js`).
- Endpoint webhook `/api/webhook/receive-stock` yang melakukan lookup reference, idempotency, dan update stok gudang.
- OpenAPI spec di `backend/src/docs/openapi.json`.

## 5. Sorotan Fitur Frontendnya

- Dashboard stok (join Product + Warehouse).
- List Purchase Request dengan detail & tombol aksi (mark pending/completed/delete).
- Form dinamis untuk membuat PR baru.
- Struktur clean architecture: server controller → service → repository, plus container untuk dependency injection.

## 6. README Lainnya

- [backend/README.md](backend/README.md) – Setup API, env, arsitektur server, possible improvements.
- [frontend/README.md](frontend/README.md) – Setup Next.js, env, arsitektur UI, fitur detail.

## 7. Possible Improvementsnya

- Tambah autentikasi/otorisasi (JWT + RBAC).
- Tambah test otomatis (unit + integration + e2e).
- Observability (structured logging, tracing, monitoring).
- CI/CD pipeline untuk lint/test sebelum deploy.

***

