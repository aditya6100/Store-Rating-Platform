# Roxiler Full-Stack Rating and Review Application

This is a full-stack web application designed to allow users to submit ratings and reviews for stores. It features a robust role-based access control system, catering to System Administrators, Store Owners, and regular Users. The application is built with a modern tech stack, featuring a NestJS backend and a React frontend.

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![Postgres](https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Features

-   **User Authentication:** Secure user registration and login with JWT-based authentication.
-   **Role-Based Access Control:** Differentiated user experiences for Administrators, Store Owners, and Users.
-   **Store Management:** Administrators can create, edit, and delete stores. Store Owners can manage their own stores.
-   **Rating and Reviews:** Users can submit, view, and update their ratings and reviews for stores.
-   **RESTful API:** A well-structured backend API for managing users, stores, and ratings.

---

## 🔐 Roles and Permissions

The application supports three distinct user roles:

-   **System Administrator:**
    -   Can manage all users and stores.
    -   Full CRUD (Create, Read, Update, Delete) operations on users and stores.
-   **Store Owner:**
    -   Can manage the stores they own.
    -   Can view and reply to ratings for their stores.
-   **Normal User:**
    -   Can view stores.
    -   Can submit, update, and delete their own ratings for stores.

---

## 🚀 How to Run the Application

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   [npm](https://www.npmjs.com/)
-   A running [PostgreSQL](https://www.postgresql.org/download/) database instance.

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

3.  **Set up environment variables:**
    Create a `.env` file in the `frontend` directory with the following content. This tells the frontend where the backend API is running.
    ```bash
    VITE_API_URL=http://localhost:3000
    ```

4.  **Start the frontend development server:**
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

## 📝 API Documentation

The backend API is documented using Swagger. Once the backend server is running, you can access the API documentation at:

[http://localhost:3000/api](http://localhost:3000/api)

Your Name - Aditya Patil
Your Email - adityabhanudas610@gmail.com

Project Link: [https://github.com/aditya6100/Store-Rating-Platform](https://github.com/aditya6100/Store-Rating-Platform)