# Roxiler Full-Stack Coding Challenge

This project is a full-stack web application that allows users to submit ratings for stores. It includes role-based access control for System Administrators, Store Owners, and Normal Users.

## Tech Stack

- **Backend:** NestJS, Prisma, PostgreSQL
- **Frontend:** React, Vite, Material-UI, TypeScript

---

## How to Run the Application

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/)
- A running [PostgreSQL](https://www.postgresql.org/download/) database instance.

---

### 1. Backend Setup

First, set up and run the backend server.

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file by copying the example file.
    ```bash
    cp .env.example .env
    ```
    Now, open the `.env` file and update the `DATABASE_URL` to point to your running PostgreSQL instance. The format is:
    `DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"`

4.  **Run database migrations:**
    This command will apply the database schema to your database.
    ```bash
    npx prisma migrate dev
    ```

5.  **Seed the database:**
    This will populate the database with initial test data, including users with different roles.
    ```bash
    npm run prisma:seed
    ```

6.  **Start the backend server:**
    ```bash
    npm run start:dev
    ```
    The backend server will start on `http://localhost:3000`.

---

### 2. Frontend Setup

Next, set up and run the frontend application in a separate terminal.

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the frontend development server:**
    ```bash
    npm run dev
    ```
    The frontend will start, typically on `http://localhost:5173`.

---

### 3. Accessing the Application

-   Open your web browser and navigate to the address provided by the Vite server (e.g., `http://localhost:5173`).
-   You will be redirected to the login page.

### Seed Data Credentials

You can use the following accounts created by the seed script to test the different roles:

-   **System Administrator:**
    -   **Email:** `admin@example.com`
    -   **Password:** `Password1!`

-   **Store Owner:**
    -   **Email:** `owner@example.com`
    -   **Password:** `Password1!`

-   **Normal User:**
    -   **Email:** `user@example.com`
    -   **Password:** `Password1!`
