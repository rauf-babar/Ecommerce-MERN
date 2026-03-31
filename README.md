# Full-Stack E-Commerce Architecture

## Overview

A scalable, monorepo-based e-commerce platform built with the MERN stack (MongoDB, Express.js, React, Node.js). The architecture separates concerns into a client-facing frontend, a dedicated administrator dashboard, and a centralized REST API backend. It features role-based access control, secure authentication protocols, and cloud-based asset delivery.

## System Architecture & Features

* **Authentication & Security:** Implemented secure user and admin login pipelines using JSON Web Tokens (JWT) stored in HTTP-only cookies, secured with `bcryptjs` password hashing. Integrated Firebase for seamless Google OAuth authentication.

* **Inventory & Admin Management:** Engineered a role-based admin panel enabling complete CRUD operations on the product database. Administrators can dynamically list products, categorize items, and manage inventory.

* **Optimized Image Processing:** Configured `multer` middleware for handling multipart/form-data. Images are temporarily cached on local disk storage before being piped directly to Cloudinary for scalable CDN delivery.

* **Dynamic Client Interface:** Built a highly responsive frontend utilizing React and Tailwind CSS. Engineered custom state-management logic (via Context API) to handle complex cart operations, including multi-size product additions, dynamic quantity tracking, and real-time total calculations.

* **Search & Filtering Algorithms:** Developed client-side filtering algorithms to map and sort products dynamically based on category, sub-category, and price variables (High-to-Low / Low-to-High) without requiring redundant database queries.

## Technical Stack

* **Frontend Interface:** React.js (Vite), Tailwind CSS, React Router DOM, Context API
* **Backend Infrastructure:** Node.js, Express.js, Axios
* **Database & ORM:** MongoDB Atlas, Mongoose
* **Cloud & External APIs:** Cloudinary (Asset Management), Firebase (Google Authentication)
* **Security & Middleware:** JWT, bcryptjs, CORS, cookie-parser, multer

## Project Structure

The repository follows a standard monorepo pattern:

* `backend/`: Contains the Node.js/Express server, Mongoose models, controllers, and API routing.
* `frontend/`: Contains the React-based client application.
* `admin/`: Contains the React-based secure administrator dashboard.

## Installation & Local Development

### Prerequisites

* Node.js (v16+)
* MongoDB Atlas Cluster URI
* Cloudinary Account API Keys
* Firebase Project Configuration (for OAuth)

### 1. Clone the Repository

```bash
git clone https://github.com/rauf-babar/MERN-Ecommerce-Platform.git
cd MERN-Ecommerce-Platform
```

### 2. Backend Initialization

```bash
cd backend
npm install
```

Create a `.env` file in the root of the `backend/` directory:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Initialization

Open a new terminal instance:

```bash
cd frontend
npm install
```

Create a `.env` file in the root of the `frontend/` directory:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
```

Start the frontend client:

```bash
npm run dev
```

### 4. Admin Dashboard Initialization

Open a third terminal instance:

```bash
cd admin
npm install
```

Start the admin client:

```bash
npm run dev
```

---

