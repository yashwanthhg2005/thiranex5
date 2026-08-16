# NOVA Store

NOVA Store is a complete, modern, responsive e-commerce product catalog built as a Web Development Capstone Project. It is designed to demonstrate high-quality frontend craftsmanship, utilizing a lightweight single-language architecture (TypeScript) and optimized assets for speed and portability.

## Features

- **Responsive Design:** Fluid layouts support mobile (320px+), tablet, and desktop viewports with zero horizontal scrolling.
- **Product Catalog:** Interactive shop with filtering by category, price range, and minimum rating.
- **Advanced Sorting:** Sort products dynamically by price (low to high, high to low), rating, newest, and featured priority.
- **Dynamic Search:** Instantly search products by name, description, and features using keywords.
- **Product Details:** Dedicated routes for all 24 items displaying ratings, specifications, tabbed features/reviews, and related product recommendations.
- **Persistent Cart & Wishlist:** Fully featured cart (with adjustable quantities, tax calculations, and shipping checks) and wishlist, persisted automatically in `localStorage`.
- **Demo Checkout:** Complete simulation checkout flow including fields validation and clean checkout screens.
- **SEO & Routing:** Client-side routing with `react-router-dom` and dynamic SEO tab titles. Handles custom 404 page routing.

## Technology Stack

- **Core Framework:** React 18
- **Language:** TypeScript (Strictly typed, no `any` types)
- **Styling:** Tailwind CSS v4 (CSS-first config via Vite plugin)
- **Build Tool:** Vite
- **Navigation:** React Router Dom v6
- **Icons:** Lucide React

## Local Development

To run the application locally on your machine, follow these steps:

1. Clone or download this repository.
2. Open your terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the local address (typically `http://localhost:5173`).

## Production Build & Preview

To build the project for production and test the static assets:

1. Compile TypeScript and build the bundle:
   ```bash
   npm run build
   ```
2. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

## Vercel Deployment

This project is fully configured and ready for direct deployment to Vercel.

### Option 1: Vercel Dashboard (Recommended)

1. Push your project to a GitHub repository.
2. Go to the [Vercel Dashboard](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel will automatically detect the **Vite** configuration. Use these settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.

### Option 2: Vercel CLI

Run the following command in the root directory:
```bash
vercel
```

*Note: The included `vercel.json` ensures that deep-nested client-side routing paths (like `/products/el-1`) reload correctly on Vercel without throwing 404 errors.*
