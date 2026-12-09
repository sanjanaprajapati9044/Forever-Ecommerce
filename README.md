# Forever - Full-Stack E-Commerce Platform

A MERN stack e-commerce application with a customer storefront, an admin panel, and a REST API backend.

## Features

**Customer storefront**
- Sign up / login with JWT authentication
- Product listing with search, category and type filters, and price sorting
- Product details with size selection
- Shopping cart saved to the database (persists after refresh and login)
- Checkout with Cash on Delivery or Stripe
- Order history with live status

**Admin panel**
- Secure admin login
- Add products with up to 4 images (uploaded to Cloudinary)
- View and delete products
- View all orders and update order status

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios, React Toastify
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Multer
- **Services:** Cloudinary (image storage), Stripe (payments)

## Project Structure

```
Forever/
  frontend/   # customer website
  admin/      # admin panel
  backend/    # Express API
```

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/forever-ecommerce.git
cd forever-ecommerce
```

### 2. Backend
```bash
cd backend
npm install
```
Create a `.env` file (see `.env.example`), then run:
```bash
npm run dev
```
The API runs on `http://localhost:4000`.

### 3. Frontend
```bash
cd frontend
npm install
```
Create a `.env` file with:
```
VITE_BACKEND_URL=http://localhost:4000
```
```bash
npm run dev
```

### 4. Admin panel
```bash
cd admin
npm install
```
Create a `.env` file with:
```
VITE_BACKEND_URL=http://localhost:4000
```
```bash
npm run dev
```

## Environment Variables (backend)

See `backend/.env.example`. You need a MongoDB connection string, a JWT secret, admin credentials, Cloudinary keys, and a Stripe secret key.

## Environment Variables

**Backend** (`backend/.env`)
```
PORT=4000
MONGODB_URI=
JWT_SECRET=
ADMIN_EMAIL=
ADMIN_PASSWORD=
CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_SECRET_KEY=
STRIPE_SECRET_KEY=
```

**Frontend and Admin** (`frontend/.env` and `admin/.env`)
```
VITE_BACKEND_URL=http://localhost:4000
```

Fill in your own values. Never commit real keys to GitHub.

## Stripe Testing

Use the test card `4242 4242 4242 4242` with any future expiry date and any CVC.

