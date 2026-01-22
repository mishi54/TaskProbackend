# Task Management System (MERN Stack)

## Project Overview

This creates a robust **Task Management System** built using the **MERN Stack** (MongoDB, Express.js, React, Node.js). The application is designed to streamline task organization, assignment, and tracking within a team or organization.

It features a secure authentication system, role-based access control (Admin, Manager, User), and a responsive user interface to ensure a seamless experience across devices.

### Key Features
*   **User Authentication**: Secure Login and Registration with JWT (JSON Web Tokens).
*   **Role-Based Access Control (RBAC)**:
    *   **Admin**: Full access to manage users and all tasks.
    *   **Manager**: Can assign tasks and view team progress.
    *   **User**: Manage their own assigned tasks and profile.
*   **Task Management**: Create, Read, Update, and Delete (CRUD) tasks.
*   **Attachments**: Support for file uploads (images/documents) on tasks.
*   **Profile Management**: Users can update their profiles and upload profile pictures.
*   **Responsive Design**: Built with TailwindCSS for a modern, mobile-friendly interface.

### Technologies Used

**Frontend:**
*   **React** (Vite)
*   **TailwindCSS** (Styling)
*   **Redux Toolkit** (State Management)
*   **React Router DOM** (Navigation)
*   **Axios** (API Requests)
*   **Formik & Yup** (Form Handling & Validation)

**Backend:**
*   **Node.js & Express.js** (Server)
*   **MongoDB & Mongoose** (Database)
*   **JWT & Bcrypt** (Authentication & Security)
*   **Multer** (File Uploads)

---

## Installation and Setup Instructions

Follow these steps to set up the project locally.

### Prerequisites
*   Node.js (v14+ recommended)
*   MongoDB (Local or Atlas Connection String)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Backend Setup
Navigate to the backend directory, install dependencies, and configure environment variables.

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory and add the following:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

```

Start the backend server:

```bash
npm run dev
```
The server will start on `http://localhost:3000` (or your defined PORT).

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies.

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

### Production Build
To build the frontend for production:

```bash
cd frontend
npm run build
```
This generates a `dist` folder that can be served statically.

---

## API Documentation

Below is a summary of the available API endpoints. You can also import the provided Postman collection (link to be added) for testing.

### Authentication
*   `POST /api/auth/register` - Register a new user (requires `multipart/form-data` for profile pic).
*   `POST /api/auth/login` - Login user and receive JWT.
*   `POST /api/auth/logout` - Logout user.

### User Management (Protected)
*   `GET /api/users/me` - Get current user profile.
*   `PATCH /api/users/update-profile` - Update profile details (requires `multipart/form-data` for profile pic).
*   `GET /api/users` - Get all users (Admin/Manager only).
*   `PATCH /api/users/:id` - Update user role (Admin only).
*   `DELETE /api/users/:id` - Delete user (Admin only).

### Task Management (Protected)
*   `GET /api/tasks` - Get all tasks.
*   `POST /api/tasks` - Create a new task (Admin/Manager).
*   `GET /api/tasks/:id` - Get task details.
*   `PATCH /api/tasks/:id` - Update a task.
*   `DELETE /api/tasks/:id` - Delete a task (Admin only).
*   `POST /api/tasks/:id/attachments` - Upload a file attachment to a task.

---

## Contribution Guidelines

We welcome contributions to improve this project! Here's how you can contribute:

1.  **Fork** the repository.
2.  **Clone** your forked repository:
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    ```
3.  **Create a new branch** for your feature or bug fix:
    ```bash
    git checkout -b feature/your-feature-name
    ```
4.  **Make your changes** and commit them:
    ```bash
    git commit -m "Add some feature"
    ```
5.  **Push** to your branch:
    ```bash
    git push origin feature/your-feature-name
    ```
6.  Open a **Pull Request** on the original repository describing your changes.

---

## License Information

This project is licensed under the **ISC License**.
