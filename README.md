# Customer Management and Import API

A Node.js, Express, and MongoDB REST API for managing customer records. This
project is intended to support customer data migration from spreadsheets and
CSV files into an e-commerce application.

## Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Customer Data Model](#customer-data-model)
- [Example Requests](#example-requests)
- [API Screenshots](#api-screenshots)
- [Planned Enhancements](#planned-enhancements)

## Features

- Create, retrieve, update, and delete customer records
- Validate customer data with a MongoDB schema
- Prevent duplicate email addresses
- Health-check endpoint
- Security middleware with Helmet and CORS

## Technology Stack

- **Runtime:** Node.js
- **Web framework:** Express
- **Database:** MongoDB with Mongoose
- **Middleware:** Helmet, CORS

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB connection URI

### Installation

1. Clone the repository and move into the project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB connection URI and desired port.
5. Start the development server:

   ```bash
   npm run dev
   ```

To start the server without Nodemon, run:

```bash
npm start
```

By default, the API is available at `http://localhost:5001`.

## Environment Variables

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Port used by the API server | `5001` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/customer_management` |

Keep `.env` private. Do not commit credentials or secrets to the repository.

## API Reference

Base URL: `http://localhost:5001`

### Health Check

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Check whether the API is running |

### Customers

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/customers` | Create a customer |
| `GET` | `/api/customers` | Retrieve all customers |
| `GET` | `/api/customers/:id` | Retrieve a customer by ID |
| `PUT` | `/api/customers/:id` | Update a customer by ID |
| `DELETE` | `/api/customers/:id` | Delete a customer by ID |

## Customer Data Model

| Field | Type | Requirements |
| --- | --- | --- |
| `firstName` | String | Required; 2–50 characters |
| `lastName` | String | Required; 2–50 characters |
| `email` | String | Required, valid format, and unique |
| `phone` | String | Optional |
| `status` | String | `active` or `inactive`; defaults to `active` |
| `createdAt` | Date | Set automatically |
| `updatedAt` | Date | Set automatically |

## Example Requests

### Create a customer

```http
POST /api/customers
Content-Type: application/json
```

```json
{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "email": "rahul@example.com",
  "phone": "9876543210"
}
```

### Retrieve all customers

```http
GET /api/customers
```

### Retrieve one customer

Replace `:id` with the customer's MongoDB document ID.

```http
GET /api/customers/:id
```

### Update a customer

```http
PUT /api/customers/:id
Content-Type: application/json
```

```json
{
  "firstName": "Rahul Kumar",
  "phone": "9999999999"
}
```

### Delete a customer

```http
DELETE /api/customers/:id
```

## API Screenshots

### Create a customer

![Postman request creating a customer](img/image.png)

### Retrieve all customers

![Postman request retrieving all customers](img/image-1.png)

### Retrieve a customer by ID

![Postman request retrieving a customer by ID](img/image-2.png)

### Update a customer

![Postman request updating a customer](img/image-3.png)

### Delete a customer

![Postman request deleting a customer](img/image-4.png)

## Planned Enhancements

- Paginate customer list results
- Import customer records from CSV
- Report invalid rows and duplicate emails in import summaries
- Add idempotency support for customer creation
- Improve structured logging and retry handling
- Expand automated API tests
