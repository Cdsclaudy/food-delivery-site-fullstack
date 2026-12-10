# Food4Thought

A full-stack food ordering and delivery app built for a database systems project. Customers can browse restaurants and order dishes, restaurant partners can manage menus and incoming orders, and delivery partners can review delivery requests.

## Screenshots

| Home | Sign in |
| --- | --- |
| ![Food4Thought home page](screenshots/home.png) | ![Food4Thought sign in page](screenshots/login.png) |

### Create an account

![Food4Thought account registration page](screenshots/signup.png)

## Features

- Customer, restaurant partner, and delivery partner accounts
- Restaurant browsing and dish menus
- Order placement, status updates, and transaction history
- Restaurant and dish creation for restaurant partners
- Responsive interface with accessible reduced-motion support

## Stack

- React 18, React Router, Bootstrap, and Axios
- Node.js, Express, and MySQL2
- MySQL database with foreign keys, functions, and an order-history trigger

## Run locally

You’ll need Node.js/npm and a running MySQL Server. The site and API run as separate processes.

### 1. Create the database

In MySQL Workbench, open `database/schema.sql` and execute the script. It creates the `FOOD_DELIVERY_SYSTEM` database, tables, count functions, and order-history trigger.

### 2. Configure and start the API

From the repository root, copy `backend/.env.example` to `backend/.env`. Set `DB_PASSWORD` in that local file to your MySQL password; never commit `.env`.

```powershell
cd backend
npm install
npm start
```

The API listens on `http://localhost:3002`.

### 3. Start the website

In a second terminal, from the repository root:

```powershell
npm install
npm start
```

Open `http://localhost:3000`.

## Project layout

```text
backend/      Express API and local database configuration
database/     MySQL schema and initial database setup
screenshots/  README preview images
src/          React app, pages, components, and styles
```

## Notes

This is an academic prototype, not a production ordering service. It does not process payments, and the current authentication implementation stores passwords as plain text; password hashing and stronger authorization should be added before any public deployment.
