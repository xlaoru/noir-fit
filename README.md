# NoirFit

> **Performance over hype.**

**A full-stack e-commerce platform** for a modern sportswear, accessories and nutrition brand. It is built around clean UX and covers the whole shopping journey, from browsing to checkout.

🔗 **Live demo:** [noir-fit-su2j.vercel.app](https://noir-fit-su2j.vercel.app/)

<img width="1280" height="609" alt="image" src="https://github.com/user-attachments/assets/715300de-95a9-45fe-803a-074d7c5d3016" />

---

## ✨ Features

### Shopping
- **Product catalog** across Men, Women, Accessories and Nutrition
- **Tag-based filtering**, **price sorting** and **newest arrivals**
- **Cart** and **wishlist** with persistent state

### Accounts
- Complete **authentication flow**: registration, login and **password reset**
- **Personal profile** with delivery address, payment details and **order history**

### Admin
- **Product management panel** for adding new items to the catalog

### Under the hood
- **Redis** for caching and session management
- **Docker** containerization for consistent deployment
- **Firebase** for media storage
- **Radix UI** primitives for accessible components

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js, React, TypeScript, Tailwind CSS, Radix UI |
| **Backend** | Node.js |
| **Database** | PostgreSQL, Prisma ORM |
| **Caching & Sessions** | Redis |
| **Storage** | Firebase (media files) |
| **DevOps** | Docker |

---

## 🧱 Architecture

```
Next.js (React + Tailwind + Radix UI)
        │
        ▼
   Node.js API ──▶ Prisma ORM ──▶ PostgreSQL
        │
        ├──▶ Redis (cache & sessions)
        └──▶ Firebase Storage (product media)
```

- **PostgreSQL + Prisma**: users, products, orders, cart and wishlist
- **Redis**: caching for faster responses, plus session storage
- **Firebase**: product images and media uploads

---

## 🚀 Getting Started

```bash
# clone the repo
git clone https://github.com/xlaoru/noir-fit.git
cd noir-fit

# install dependencies
npm install

# run database migrations
npx prisma migrate dev

# start the app
[npm run dev]
```

### Run with Docker

```bash
[docker compose up --build]
```

### Environment variables

Create a `.env` file:

```env
[DATABASE_URL=postgresql://...]
[REDIS_URL=redis://...]
[FIREBASE_...=...]
[AUTH_SECRET=...]
```

---

## 👤 Author

**Illia Sokolov**, Full-Stack & Mobile Developer

[GitHub](https://github.com/xlaoru) · [LinkedIn](https://linkedin.com/in/illia-sokolov-423545248) · [sia212007@gmail.com](mailto:sia212007@gmail.com)
