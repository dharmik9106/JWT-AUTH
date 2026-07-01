
# 🔐 JWT Authentication API

A secure REST API built using **Node.js**, **Express.js**, **MongoDB**, and **JWT (JSON Web Token)** for user authentication and authorization.

This project demonstrates complete JWT Authentication including user registration, login, protected routes, and middleware authentication.

---

## 🚀 Features

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Token Generation
- Protected Routes
- Authentication Middleware
- MongoDB Database Integration
- Error Handling
- Clean Project Structure
- Environment Variables Support

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- Nodemon

---

## 📁 Project Structure

```
JWT PROJECT/
│
├── Config/
│   └── db.js
│
├── Controller/
│   └── usercontroller.js
│
├── Middleware/
│   ├── auth.js
│   └── HttpError.js
│
├── Model/
│   └── usermodel.js
│
├── Routes/
│   └── userroute.js
│
├── .env
├── app.js
├── package.json
└── README.md
```
---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/dharmik9106/JWT-AUTH.git
```

### Move into project

```bash
cd JWT-AUTH/JWT\ PROJECT
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
PORT=5000

MONGODB_URL=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

### Start Development Server

```bash
npm run dev
```

Server will start on

```
http://localhost:5000
```
---

# 📌 API Endpoints

## Register User

**POST**

```
/api/user/register
```

### Request Body

```json
{
  "name": "Dharmik",
  "email": "dharmik@gmail.com",
  "password": "123456"
}
```
---

## Login User

**POST**

```
/api/user/login
```
### Request Body

```json
{
  "email": "dharmik@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "success": true,
  "token": "JWT_TOKEN"
}
```
---

## Get All Users (Protected)

**GET**

```
/api/user/all
```

### Headers

```
Authorization: Bearer YOUR_JWT_TOKEN
```
---

## Get Profile (Protected)

**GET**

```
/api/user/profile
```

### Headers

```
Authorization: Bearer YOUR_JWT_TOKEN
```
---

# 🔒 Authentication

This project uses **JWT Bearer Token Authentication**.

Include the token in every protected request.

```
Authorization: Bearer YOUR_TOKEN
```

---

## 📦 Dependencies

```json
express
mongoose
jsonwebtoken
bcryptjs
dotenv
nodemon
```
---

## ▶️ Scripts

Start Development Server

```bash
npm run dev
```
Start Production

```bash
npm start
```
---

## 🧪 Testing

You can test APIs using:

- Postman
- Thunder Client
- Insomnia

---

## 📷 Sample Workflow

```text
Register User
      │
      ▼
Login User
      │
      ▼
Receive JWT Token
      │
      ▼
Add Token in Authorization Header
      │
      ▼
Access Protected Routes
```

---

## 📖 Learning Objectives

This project helps you understand:

- Express Routing
- MongoDB CRUD Operations
- JWT Authentication
- Password Hashing
- Middleware
- Authorization
- REST API Development
- Environment Variables

---

## 👨‍💻 Author

**Dharmik Ahir**

GitHub:
https://github.com/dharmik9106

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and feel free to contribute.
---
## 📄 License

This project is licensed under the MIT License.
