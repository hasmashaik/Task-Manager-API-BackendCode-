# Task Manager API

A simple **Node.js + Express + PostgreSQL REST API** for managing tasks with **JWT authentication**.

This project demonstrates:

* Backend API development
* Authentication using JWT
* PostgreSQL database connection
* CRUD operations
* API testing using Postman

---

# Tech Stack

Backend:

* Node.js
* Express.js

Database:

* PostgreSQL

Authentication:

* JWT (JSON Web Token)

Testing:

* Postman

---

# Project Structure

```
task-manager-api
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   └── taskController.js
│
├── middleware
│   └── authMiddleware.js
│
├── routes
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── README.md
└── server.js
```

---

# Installation

Clone the repository:

```
git clone https://github.com/yourusername/task-manager-api.git
```

Go into project folder:

```
cd task-manager-api
```

Install dependencies:

```
npm install
```

Start the server:

```
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

# Environment Variables

Create `.env` file:

```
PORT=5000

DB_USER=postgres
DB_PASSWORD=1234
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskdb

JWT_SECRET=mysecretkey
```

Explanation:

PORT → server port
DB_USER → database username
DB_PASSWORD → database password
DB_NAME → PostgreSQL database
JWT_SECRET → secret key used to generate JWT token

---

# Database Table

Create this table in PostgreSQL.

```
CREATE TABLE tasks(
id SERIAL PRIMARY KEY,
title TEXT,
description TEXT
);
```

---

# API Endpoints

Authentication:

```
POST /api/auth/login
```

Tasks:

```
POST /api/tasks
GET /api/tasks
GET /api/tasks/:id
PUT /api/tasks/:id
DELETE /api/tasks/:id
```

---

# Postman Testing (Step-by-Step)

Open **Postman**.

---

## 1 Login User

Method

```
POST
```

URL

```
http://localhost:5000/api/auth/login
```

Body → JSON

```
{
 "email": "test@gmail.com"
}
```

Response:

```
{
 "token": "JWT_TOKEN"
}
```

Copy the **token**.

---

## 2 Create Task

Method

```
POST
```

URL

```
http://localhost:5000/api/tasks
```

Headers:

```
Authorization : Bearer TOKEN
Content-Type : application/json
```

Body:

```
{
 "title":"Learn Node",
 "description":"Practice Express APIs"
}
```

Response:

```
Task created
```

---

## 3 Get All Tasks

Method

```
GET
```

URL

```
http://localhost:5000/api/tasks
```

Header:

```
Authorization : Bearer TOKEN
```

Response:

List of tasks.

---

## 4 Get Task By ID

Method

```
GET
```

URL

```
http://localhost:5000/api/tasks/1
```

Header:

```
Authorization : Bearer TOKEN
```

---

## 5 Update Task

Method

```
PUT
```

URL

```
http://localhost:5000/api/tasks/1
```

Body:

```
{
"title":"Learn Backend",
"description":"Practice APIs daily"
}
```

---

## 6 Delete Task

Method

```
DELETE
```

URL

```
http://localhost:5000/api/tasks/1
```

---

# Code Explanation

## server.js

Main entry point of the application.

Responsibilities:

* Create Express server
* Load environment variables
* Connect routes
* Start the server

---

## db.js

Responsible for database connection.

Uses PostgreSQL Pool to connect to database.

Example:

```
const pool = new Pool({
 user: process.env.DB_USER,
 password: process.env.DB_PASSWORD,
 host: process.env.DB_HOST,
 database: process.env.DB_NAME
})
```

The query function executes SQL queries.

---

## authController.js

Handles authentication logic.

Main tasks:

* Validate user login
* Generate JWT token

Example:

```
jwt.sign({userId}, process.env.JWT_SECRET)
```

---

## taskController.js

Handles task operations.

Functions:

Create Task
Get All Tasks
Get Task By ID
Update Task
Delete Task

Example SQL query:

```
INSERT INTO tasks (title,description)
VALUES ($1,$2)
```

---

## authMiddleware.js

Protects routes using JWT.

Steps:

1 Verify token
2 Decode user information
3 Allow access to API

If token invalid → access denied.

---

# Features

User authentication using JWT
CRUD APIs for tasks
PostgreSQL database integration
Protected routes using middleware
RESTful API structure

---

# Future Improvements

User registration
Task status (completed / pending)
Pagination
Search functionality
Role based authentication

---

# Author

Backend Developer Learning Project
