# Bus Booking System using Sequelize ORM

## Objective

In this phase, we transition from raw SQL queries to Sequelize ORM for database operations. Sequelize simplifies interactions with MySQL by allowing developers to work with JavaScript objects instead of writing SQL queries manually.

This project demonstrates:

- Creating Sequelize models
- Inserting data using Sequelize
- Retrieving data using Sequelize queries
- Filtering records using conditions
- Building REST APIs with Express and Sequelize
- Testing APIs using Postman

---

# Technologies Used

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- MySQL2
- Postman

---

# Project Structure

```text
bus-booking-sequelize/
│
├── config/
│   └── database.js
│
├── models/
│   ├── User.js
│   ├── Bus.js
│   ├── Booking.js
│   └── Payment.js
│
├── controllers/
│   ├── userController.js
│   └── busController.js
│
├── routes/
│   ├── userRoutes.js
│   └── busRoutes.js
│
├── seed.js
├── server.js
├── package.json
└── package-lock.json
```

---

# Step 1: Install Dependencies

Initialize the project:

```bash
npm init -y
```

Install required packages:

```bash
npm install express sequelize mysql2
```

Install nodemon (optional):

```bash
npm install nodemon --save-dev
```

---

# Step 2: Create Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE bus_booking_db;
```

Verify:

```sql
SHOW DATABASES;
```

---

# Step 3: Configure Sequelize Connection

Create `config/database.js`.

```javascript
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "bus_booking_db",
  "root",
  "your_password",
  {
    host: "localhost",
    dialect: "mysql",
    logging: false,
  }
);

module.exports = sequelize;
```

---

# Step 4: Define Sequelize Models

## User Model

Fields:

- id
- name
- email
- phone

## Bus Model

Fields:

- id
- busNumber
- source
- destination
- totalSeats
- availableSeats

## Booking Model

Fields:

- id
- bookingDate
- seatsBooked

## Payment Model

Fields:

- id
- amount
- paymentStatus

---

# Step 5: Insert Sample Data

Create a file named `seed.js`.

Using Sequelize's `bulkCreate()` method:

### Users

```javascript
await User.bulkCreate([
  {
    name: "Zaid",
    email: "zaid@gmail.com",
    phone: "9876543210",
  },
  {
    name: "Ali",
    email: "ali@gmail.com",
    phone: "9876543211",
  },
  {
    name: "Ahmed",
    email: "ahmed@gmail.com",
    phone: "9876543212",
  },
]);
```

### Buses

```javascript
await Bus.bulkCreate([
  {
    busNumber: "UP81A1001",
    source: "Delhi",
    destination: "Lucknow",
    totalSeats: 50,
    availableSeats: 25,
  },
  {
    busNumber: "UP81A1002",
    source: "Agra",
    destination: "Jaipur",
    totalSeats: 40,
    availableSeats: 8,
  },
]);
```

Run:

```bash
node seed.js
```

Expected Output:

```text
Sample Data Inserted
```

---

# Step 6: Implement Sequelize Queries

## Fetch All Users

Use Sequelize's `findAll()` method.

```javascript
const users = await User.findAll();
```

### Sample Output

```json
[
  {
    "id": 1,
    "name": "Zaid",
    "email": "zaid@gmail.com",
    "phone": "9876543210"
  },
  {
    "id": 2,
    "name": "Ali",
    "email": "ali@gmail.com",
    "phone": "9876543211"
  }
]
```

---

## Filter Buses by Available Seats

Retrieve buses where available seats are greater than a specified value.

```javascript
const buses = await Bus.findAll({
  where: {
    availableSeats: {
      [Op.gt]: seats,
    },
  },
});
```

### Example

If seats = 10

```javascript
GET /buses/available/10
```

### Response

```json
[
  {
    "id": 1,
    "busNumber": "UP81A1001",
    "source": "Delhi",
    "destination": "Lucknow",
    "totalSeats": 50,
    "availableSeats": 25
  }
]
```

---

# Step 7: Create API Endpoints

## User APIs

### Add New User

**POST**

```http
POST /users
```

Request Body:

```json
{
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "phone": "9876543213"
}
```

Response:

```json
{
  "id": 4,
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "phone": "9876543213"
}
```

---

### Get All Users

**GET**

```http
GET /users
```

Response:

```json
[
  {
    "id": 1,
    "name": "Zaid",
    "email": "zaid@gmail.com",
    "phone": "9876543210"
  }
]
```

---

## Bus APIs

### Add New Bus

**POST**

```http
POST /buses
```

Request Body:

```json
{
  "busNumber": "UP81A1003",
  "source": "Delhi",
  "destination": "Kanpur",
  "totalSeats": 45,
  "availableSeats": 20
}
```

Response:

```json
{
  "id": 3,
  "busNumber": "UP81A1003",
  "source": "Delhi",
  "destination": "Kanpur",
  "totalSeats": 45,
  "availableSeats": 20
}
```

---

### Get Buses by Available Seats

**GET**

```http
GET /buses/available/:seats
```

Example:

```http
GET /buses/available/10
```

Response:

```json
[
  {
    "id": 1,
    "busNumber": "UP81A1001",
    "source": "Delhi",
    "destination": "Lucknow",
    "totalSeats": 50,
    "availableSeats": 25
  },
  {
    "id": 3,
    "busNumber": "UP81A1003",
    "source": "Delhi",
    "destination": "Kanpur",
    "totalSeats": 45,
    "availableSeats": 20
  }
]
```

---

# Step 8: Start Server

Run:

```bash
node server.js
```

Expected Output:

```text
Database Connected
Server running on port 3000
```

---

# Postman Testing

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | /users | Add a new user |
| GET | /users | Retrieve all users |
| POST | /buses | Add a new bus |
| GET | /buses/available/:seats | Retrieve buses with available seats greater than specified value |

---

# Results

Successfully completed:

- Defined Sequelize models:
  - Users
  - Buses
  - Bookings
  - Payments

- Inserted sample data using Sequelize

- Retrieved all users using `findAll()`

- Filtered buses using `where` condition and `Op.gt`

- Created REST APIs using Express and Sequelize

- Tested APIs successfully using Postman

---

# Conclusion

Sequelize ORM simplifies database operations by providing model-based interactions with MySQL. In this project, Sequelize was used to define models, insert records, query data, filter results, and build RESTful APIs without writing raw SQL queries. This approach improves code readability, maintainability, and scalability for modern Node.js applications.