# Khalsa Cloth & Garments — Website

A full-stack e-commerce website for Khalsa Cloth & Garments, Gambat.

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | Next.js 14, TypeScript, Tailwind  |
| Backend  | Node.js, Express.js               |
| Database | MongoDB Atlas                     |
| Storage  | Cloudinary (product images)       |
| Deploy   | Vercel (frontend) + Railway (API) |

# Khalsa Cloth & Garments — Website

A full-stack e-commerce website for Khalsa Cloth & Garments, Gambat.

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | Next.js 14, TypeScript, Tailwind  |
| Backend  | Node.js, Express.js               |
| Database | MongoDB Atlas                     |
| Storage  | Cloudinary (product images)       |
| Deploy   | Vercel (frontend) + Railway (API) |

---

## Project Structure

```
khalsa-cloth/
├── frontend/                   # Next.js app
│   ├── src/
│   │   ├── app/                # Pages (App Router)
│   │   │   ├── page.tsx        # Homepage
│   │   │   ├── shop/           # Shop / catalogue
│   │   │   ├── product/[slug]/ # Product detail
│   │   │   ├── cart/           # Cart & checkout
│   │   │   └── admin/          # Admin dashboard
│   │   ├── components/
│   │   │   ├── layout/         # Navbar, Footer
│   │   │   ├── home/           # Hero, Categories, etc.
│   │   │   └── shop/           # ProductCard, CartSidebar
│   │   ├── context/            # CartContext (global state)
│   │   ├── lib/                # API client (axios)
│   │   └── types/              # TypeScript interfaces
│   └── package.json

└── backend/                    # Express API
    ├── src/
    │   ├── server.js           # Entry point
    │   ├── config/             # DB + Cloudinary setup
    │   ├── models/             # Product, Order, User
    │   ├── controllers/        # Route handlers
    │   ├── routes/             # Express routers
    │   ├── middleware/         # JWT auth guard
    │   └── utils/seed.js       # Sample data seeder
    └── package.json
```

---

## Quick Start

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Fill in your MongoDB URI, JWT secret, and Cloudinary keys
npm install
npm run seed          # Creates admin user + sample products
npm run dev           # Runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.local.example .env.local
# Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_WHATSAPP_NUMBER
npm install
npm run dev           # Runs on http://localhost:3000
```

### 3. Admin Dashboard

Visit `http://localhost:3000/admin`

Login with credentials from your `.env`:
- Email: `admin@khalsacloth.com`
- Password: `Admin@1234`

---

## Environment Variables

### Backend (`backend/.env`)

| Variable                | Description                             |
|-------------------------|-----------------------------------------|
| `MONGO_URI`             | MongoDB Atlas connection string         |
| `JWT_SECRET`            | Secret for signing JWT tokens           |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name              |
| `CLOUDINARY_API_KEY`    | Cloudinary API key                      |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret                   |
| `ADMIN_EMAIL`           | Admin login email                       |
| `ADMIN_PASSWORD`        | Admin login password                    |

### Frontend (`frontend/.env.local`)

| Variable                        | Description             |
|---------------------------------|-------------------------|
| `NEXT_PUBLIC_API_URL`           | Backend API base URL    |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`   | WhatsApp number (92xxx) |

---

## API Endpoints

### Public
| Method | Route                  | Description                     |
|--------|------------------------|---------------------------------|
| GET    | `/api/products`        | List products                   |
| GET    | `/api/products/:slug`  | Get product by slug             |
| POST   | `/api/orders`          | Place order (COD)               |

### Admin (JWT required)
| Method | Route                       | Description                 |
|--------|-----------------------------|-----------------------------|
| POST   | `/api/auth/login`           | Admin login                 |
| POST   | `/api/products`             | Create product              |
| PUT    | `/api/products/:id`         | Update product              |
| DELETE | `/api/products/:id`         | Delete product              |
| GET    | `/api/orders`               | List all orders             |
| PATCH  | `/api/orders/:id/status`    | Update order status         |

---

## Deployment

### Frontend → Vercel

```bash
cd frontend
npx vercel --prod
# Set env variables in Vercel dashboard
```

### Backend → Railway

1. Push backend to GitHub
2. Create new Railway project → Deploy from GitHub
3. Add environment variables in Railway dashboard
4. Get the public URL → use as `NEXT_PUBLIC_API_URL`

---

## Features

- ✅ Responsive mobile-first design
- ✅ Product catalogue with category filters
- ✅ Shopping cart with localStorage persistence
- ✅ Cash on Delivery checkout
- ✅ WhatsApp ordering integration
- ✅ Admin dashboard (products + orders)
- ✅ Cloudinary image upload
- ✅ JWT authentication
- ✅ SEO optimized (metadata, OG tags)

---

## Contact

**Khalsa Cloth & Garments**  
Gambat, Khairpur, Sindh, Pakistan  
Instagram: [@ideal_products_gbt](https://instagram.com/ideal_products_gbt)
