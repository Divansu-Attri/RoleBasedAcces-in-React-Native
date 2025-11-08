# Role-Based Access App

This project is a **Role-Based Access Control (RBAC) application** built with **React Native** for the frontend and **Express + MongoDB** for the backend. Users can register and log in, and admin users can manage all users, change roles, delete users, and create new users.

---

## Features

### Frontend (React Native)
- User registration and login
- Role-based dashboard
- Admin panel:
  - Manage users
  - Change user roles
  - Delete users
- Responsive for mobile and web
- Navigation using Expo Router
- AsyncStorage and SecureStore for local storage
- Picker component for role selection

### Backend (Express + MongoDB)
- REST API for user management
- Role-based access control (RBAC)
- Password hashing with bcryptjs
- JWT authentication
- Input validation using express-validator
- MongoDB database integration
- CORS enabled for cross-origin requests

---

## Getting Started

### Prerequisites
- Node.js & npm
- MongoDB (local or cloud)
- Expo CLI (`npm install -g expo-cli`)

### Backend Setup

---

 Navigate to the backend folder:
```bash

cd backend
npm install

Create a .env file and these Variables:

PORT=5000
MONGO_URI=mongodb+srv://Attri:Divansu1234@clu-ster.cddjgd6.mongodb.net/RN_rolebased?retryWrites=true&w=majority&appName=clu-
JWT_SECRET=THISISMYSECRETJSONWEBTOKENITSPRIVATEKEY
JWT_EXPIRES_IN=7d

Start the server:
npm run dev

Navigate to the frontend folder:

cd frontend
npm install

Start command for web and mobile both:
On mobile, download the Expo Go app and scan the QR code that appears in the terminal after running the app.

npx expo start

---


Tech Stack

Frontend

React Native

Expo

React Navigation

Axios

AsyncStorage & SecureStore

Backend

Node.js

Express

MongoDB + Mongoose

JWT Authentication

bcryptjs