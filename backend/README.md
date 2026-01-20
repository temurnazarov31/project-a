# Inventory App Backend

## Overview
Node.js + Express + MongoDB backend for the B2B inventory app.

## Setup
1. Copy `.env.example` to `.env` and fill in values.
2. Install dependencies:

```bash
npm install
```

3. Run the API:

```bash
npm run dev
```

## API Routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `GET /api/selling-lists`
- `GET /api/selling-lists/:id`
- `POST /api/selling-lists`
- `POST /api/selling-lists/:id/mark-sold`
