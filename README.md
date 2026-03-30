# 🏫 School Management API

A backend application built using Node.js, Express.js, and MySQL to manage school data.  
It allows users to add schools and retrieve a list of schools sorted by proximity to a given location.

---

## 🚀 Features

- Add new schools with location details
- Fetch all schools sorted by nearest distance
- Distance calculation using Haversine formula
- RESTful API design
- Input validation and error handling

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MySQL
- dotenv
- mysql2

---

## 📁 Project Structure
school-management-api/
│
├── config/
│ └── db.js
│
├── controllers/
│ └── schoolController.js
│
├── routes/
│ └── schoolRoutes.js
│
├── utils/
│ └── distance.js
│
├── server.js
├── package.json
├── .env


### 3️⃣ Create .env file


PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Vijit@123
DB_NAME=schoolDB

### 4️⃣ Setup MySQL Database

Run the following SQL:


CREATE DATABASE schoolDB;

USE schoolDB;

CREATE TABLE schools (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(255) NOT NULL,
address VARCHAR(255) NOT NULL,
latitude FLOAT NOT NULL,
longitude FLOAT NOT NULL
);


---

### 5️⃣ Start the server


node server.js


## 📌 API Endpoints

### ➤ 1. Add School

- **URL:** `/api/addSchool`
- **Method:** `POST`

#### Request Body:
```json
{
  "name": "ABC School",
  "address": "Delhi",
  "latitude": 28.6139,
  "longitude": 77.2090
}
Response:
{
  "message": "School added successfully",
  "schoolId": 1
}
➤ 2. List Schools (Sorted by Distance)
URL: /api/listSchools
Method: GET
Query Params:
latitude=28.6
longitude=77.2
Example:
http://localhost:3000/api/listSchools?latitude=28.6&longitude=77.2
Response:
[
  {
    "id": 1,
    "name": "ABC School",
    "address": "Delhi",
    "latitude": 28.6139,
    "longitude": 77.209,
    "distance": 1.78
  }
]