# Swad & Hearth

E-commerce storefront for traditional Indian Thekua and festive Gujiya, built with React, Vite, and Tailwind CSS.

All data (cart, wishlist, orders, promo codes, user accounts, and admin updates) is stored in browser `localStorage` with no external backend required.

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS v4
- React Router v7
- Lucide Icons

## Features

- **Storefront**: Home, Shop (category filter, search, sort, wishlist filter, flavor quiz), Product Detail (250g / 500g / 1kg pack weights and gift combos), Our Story, Ingredients & Quality, and Contact.
- **Cart & Checkout**: Slide-over cart drawer, promo code support (`SWAD10`), address pre-fill for signed-in users, order confirmation, and a WhatsApp order message preview.
- **Customer Portal (`/account`)**: Profile, saved addresses (add, delete, set default), order history with live status badges, and wishlist.
- **Admin Dashboard (`/admin`)**: Overview metrics, product CRUD with stock toggle, order status management, promo code management, customer directory, contact inquiries, and store settings.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Demo Accounts (`/login`)

- **Customer**: `customer@swadandhearth.example` / `demo123`
- **Admin**: `admin@swadandhearth.example` / `admin123`
- **Promo Code**: `SWAD10` (10% off)

## Project Structure

```text
public/
  images/          Product photos and brand emblem
src/
  components/      Navbar, Footer, CartDrawer, ProductCard, FlavorQuiz, ProtectedRoute
  context/         StoreContext (localStorage state and actions)
  data/            Product catalog and initial seed data
  pages/           Home, Shop, ProductDetail, Story, Ingredients, Contact, Checkout, Login, Register, Account, Admin
```
