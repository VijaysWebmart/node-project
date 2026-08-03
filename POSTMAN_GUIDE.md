# 📬 Postman Documentation & API Guide

This guide provides full instructions and ready-to-use requests for testing the **Node.js Authentication API** using Postman.

---

## ⚡ Option 1: Quick Import (Recommended)

1. Open **Postman**.
2. Click **Import** (top-left corner).
3. Select or drag-and-drop the file:
   [`c:\Node project\postman_collection.json`](file:///c:/Node%20project/postman_collection.json)
4. Click **Import**. You will see the collection **"Node.js Auth System API"** added to your sidebar with all pre-configured endpoints!

---

## 🛠️ Option 2: Manual API Requests Setup

Base URL: `http://localhost:5050`

---

### 1. Health Check
- **Method**: `GET`
- **URL**: `http://localhost:5050/api/health`
- **Headers**: None
- **Body**: None
- **Expected Response (200 OK)**:
  ```json
  {
    "status": "OK",
    "message": "Authentication server is running smoothly."
  }
  ```

---

### 2. User Registration
- **Method**: `POST`
- **URL**: `http://localhost:5050/api/auth/register`
- **Headers**:
  - `Content-Type`: `application/json`
- **Body** (`raw` -> `JSON`):
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Expected Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "User registered successfully!",
    "token": "eyJhbGciOiJIUzI1Ni...",
    "user": {
      "id": "1785755705177",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-08-03T11:15:05.178Z"
    }
  }
  ```

---

### 3. User Login
- **Method**: `POST`
- **URL**: `http://localhost:5050/api/auth/login`
- **Headers**:
  - `Content-Type`: `application/json`
- **Body** (`raw` -> `JSON`):
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Expected Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Login successful!",
    "token": "eyJhbGciOiJIUzI1Ni...",
    "user": {
      "id": "1785755705177",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-08-03T11:15:05.178Z"
    }
  }
  ```

---

### 4. Get User Profile (Protected Route)
- **Method**: `GET`
- **URL**: `http://localhost:5050/api/auth/me`
- **Auth Tab** in Postman:
  - **Type**: `Bearer Token`
  - **Token**: `<Paste the token returned from Register or Login>`
- *Or via Headers Tab*:
  - `Authorization`: `Bearer <token>`
- **Expected Response (200 OK)**:
  ```json
  {
    "success": true,
    "user": {
      "id": "1785755705177",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-08-03T11:15:05.178Z"
    }
  }
  ```

---

## 🔑 Automatic Token Capture in Postman

If you imported `postman_collection.json`, the **Register** and **Login** requests include a post-response test script that automatically saves the JWT token into a Postman variable named `jwt_token`.

The **Get Current User Profile** request will automatically use `{{jwt_token}}` so you don't need to manually copy and paste the token!
