# Online Book Store

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Sequelize-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Render](https://img.shields.io/badge/Deployed%20on-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)

**A complete full-stack book marketplace for discovering books, managing carts and orders, and running an e-commerce administration workspace.**

[Features](#-features) · [Tech Stack](#-tech-stack) · [Quick Start](#-quick-start) · [API Documentation](#-api-documentation) · [Deployment](#-deployment)

</div>

---

## About the Project

**Online Book Store** is a React and Express-based e-commerce application with JWT authentication, role-based access control, MySQL persistence, product image uploads, email notifications, and a dedicated administration dashboard.

The application provides a customer-facing catalog and a protected admin experience in one responsive interface. It is organized as a `client` SPA and a `server` REST API, making it straightforward to develop, deploy, and scale independently.

---

## Features

### Customer Experience

- Browse a responsive book catalog
- Search books by title or author
- Filter books by price range and category
- View stock availability and book images
- Add books to a persistent shopping cart
- Review, update, and remove cart items
- Place orders and view order history
- Manage profile information
- Verify passwords and update account credentials
- Request password resets through email

### Authentication and Security

- User registration and login
- JWT-based protected routes
- Password hashing with bcrypt
- Role-based access for `user`, `admin`, and `super-admin`
- Protected frontend and backend routes
- CORS origin configuration
- Password reset token support

### Administration

- Analytics dashboard with:
  - Total revenue
  - Total books
  - Total users
  - Total orders
  - Best-selling books chart
- Create and manage books
- Upload book cover images
- Manage book categories
- View and update all orders
- View and delete users
- Create administrator accounts
- Manage the platform with `admin` and `super-admin` permissions

### Backend and Platform

- RESTful Express API
- Sequelize models, migrations, associations, and seeders
- Swagger/OpenAPI documentation
- Multer-powered image uploads
- MySQL relational data storage
- Nodemailer email delivery
- Render Blueprint deployment configuration

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router 7, Vite 7 |
| Styling | Bootstrap 5, custom CSS |
| State and Services | React hooks, Axios |
| Charts | Recharts |
| Notifications | React Toastify |
| Backend | Node.js, Express 5 |
| Database | MySQL |
| ORM | Sequelize 6 |
| Authentication | JSON Web Tokens, bcrypt |
| File Uploads | Multer |
| Email | Nodemailer |
| API Docs | Swagger UI and swagger-jsdoc |
| Development | Nodemon, ESLint |
| Deployment | Render |

---

## Project Structure

```text
online-book-store/
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── helper/
│       ├── layout/
│       ├── pages/
│       └── services/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── migrations/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seeders/
│   ├── services/
│   ├── uploads/
│   └── utils/
├── render.yaml
└── README.md
```

---

## Prerequisites

Install the following before starting:

- [Node.js](https://nodejs.org/) 18 or newer
- [Yarn](https://yarnpkg.com/)
- [MySQL](https://www.mysql.com/) 8 or a compatible MySQL provider
- An SMTP email account for password and order emails

Verify the tools:

```bash
node --version
yarn --version
mysql --version
```

---

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/SS-Barath/online-book-store.git
cd online-book-store
```

### 2. Create the Database

```sql
CREATE DATABASE `book-store`;
```

If you use a database name other than `book-store`, set `DB_NAME` in the server environment file.

### 3. Configure the API

Create `server/.env`:

```env
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=book-store
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=use_a_long_random_secret
EMAIL_USER=your_smtp_email
EMAIL_PASS=your_smtp_app_password
CLIENT_URL=http://localhost:5173
```

> Keep real credentials outside version control. Never commit `.env` files or expose SMTP passwords in source code.

### 4. Install Dependencies

```bash
cd server
yarn install

cd ../client
yarn install
```

### 5. Configure the Frontend

Create `client/.env`:

```env
VITE_API_URL=http://localhost:4000
```

The client automatically appends `/api` to this origin.

### 6. Run Database Migrations

From the `server` directory:

```bash
yarn sequelize-cli db:migrate
```

To populate demo categories, books, users, carts, and orders:

```bash
yarn sequelize-cli db:seed:all
```

Seed demo data only once because the seeders are not designed to be idempotent.

### 7. Start the Application

Open one terminal for the API:

```bash
cd server
yarn dev
```

Open a second terminal for the client:

```bash
cd client
yarn dev
```

Visit:

- Frontend: <http://localhost:5173>
- Backend: <http://localhost:4000>
- API health check: <http://localhost:4000/>
- Swagger UI: <http://localhost:4000/api-docs>

---

## Demo Accounts

Demo account credentials are created by the seeders.

| Role | Email | Password |
|---|---|---|
| Super Admin | `saravanan2211@gmail.com` | `SuperSecret123` |
| Admin | `arjundas36@gmail.com` | `password123` |
| Customer | `ashwinkumar84@gmail.com` | `password123` |

> Change or remove demo credentials before using the project in production.

---

## Available Commands

### Frontend

Run these commands from `client/`:

| Command | Description |
|---|---|
| `yarn dev` | Start the Vite development server |
| `yarn build` | Create the production build in `dist/` |
| `yarn preview` | Preview the production build locally |
| `yarn lint` | Run ESLint |

### Backend

Run these commands from `server/`:

| Command | Description |
|---|---|
| `yarn dev` | Start the API with Nodemon |
| `yarn start` | Start the API with Node.js |
| `yarn sequelize-cli db:migrate` | Apply database migrations |
| `yarn sequelize-cli db:migrate:undo` | Undo the latest migration |
| `yarn sequelize-cli db:seed:all` | Load all seed data |
| `yarn sequelize-cli db:seed:undo:all` | Remove all seeded data |

---

## API Documentation

When the server is running, open:

```text
http://localhost:4000/api-docs
```

The API is grouped under the following routes:

| Resource | Base Route |
|---|---|
| Authentication | `/api/auth` |
| Administration | `/api/admin` |
| Books | `/api/books` |
| Categories | `/api/categories` |
| Cart | `/api/cart` |
| Orders | `/api/orders` |
| Uploaded images | `/uploads` |

Protected endpoints require an `Authorization` header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Environment Variables

### API (`server/.env`)

| Variable | Required | Description |
|---|---:|---|
| `PORT` | No | API port; defaults to `4000` |
| `DB_HOST` | Yes | MySQL host |
| `DB_PORT` | No | MySQL port; defaults to `3306` |
| `DB_NAME` | Yes | MySQL database name |
| `DB_USER` | Yes | MySQL username |
| `DB_PASSWORD` | Yes | MySQL password |
| `JWT_SECRET` | Yes | Secret used to sign JWT tokens |
| `EMAIL_USER` | Yes | SMTP sender email |
| `EMAIL_PASS` | Yes | SMTP password or app password |
| `CLIENT_URL` | Yes | Allowed frontend origin; multiple origins may be comma-separated |

### Web App (`client/.env`)

| Variable | Required | Description |
|---|---:|---|
| `VITE_API_URL` | No | API origin; defaults to `http://localhost:4000` |

---

## Deployment

This repository includes a Render Blueprint in `render.yaml`. It provisions:

- An Express API web service
- A Vite static site
- Automatic database migrations during API startup
- Render-generated JWT secrets
- Service-to-service frontend and API URL variables

### Render Deployment Steps

1. Push the repository to GitHub.
2. Create an external MySQL database accessible from Render.
3. Open the Render Dashboard and create a **Blueprint** from this repository.
4. Enter the database and SMTP credentials when prompted.
5. Allow Render to create and deploy both services.
6. Open the API Shell once and run:

   ```bash
   yarn sequelize-cli db:seed:all
   ```

7. Configure persistent image storage before accepting real uploads.

Book uploads are written to `server/uploads`. Render's default filesystem is ephemeral, so uploaded covers may disappear after a restart or deployment. Use a persistent disk or managed object storage for production.

---

## Production Checklist

- Replace the JWT secret with a strong random value
- Replace all demo credentials
- Keep `.env` files outside source control
- Configure one or more trusted `CLIENT_URL` origins
- Use persistent storage for uploaded book images
- Enable HTTPS and production-grade CORS rules
- Use a managed MySQL database with backups
- Configure a dedicated SMTP account
- Add automated tests and CI/CD

---

## Troubleshooting

### API cannot connect to MySQL

- Confirm MySQL is running
- Verify `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`
- Confirm the configured user can access the database

### Frontend cannot reach the API

- Confirm `VITE_API_URL` is set correctly
- Restart Vite after changing `client/.env`
- Confirm `CLIENT_URL` matches the frontend origin
- Check that the API is running on port `4000`

### CORS error

Set `CLIENT_URL` to the exact frontend origin, for example:

```env
CLIENT_URL=http://localhost:5173
```

For multiple approved origins, use comma-separated values.

### Email delivery fails

- Verify `EMAIL_USER`
- Use an SMTP app password instead of a normal account password when required
- Confirm that the SMTP provider permits application access

---

## Author

**SS-Barath**

- GitHub: [@SS-Barath](https://github.com/SS-Barath)

---

<div align="center">

### Built for learning, scaling, and shipping book commerce experiences.

</div>
