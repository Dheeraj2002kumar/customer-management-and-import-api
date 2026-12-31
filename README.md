# Customer Management and Import API

A Node.js, Express, and MongoDB REST API for managing customer records in an
e-commerce application. The API provides customer CRUD operations and supports
paginated, searchable, filterable, and sortable customer listings.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Customer Data Model](#customer-data-model)
- [Request Examples](#request-examples)
- [API Screenshots](#api-screenshots)
- [Planned Enhancements](#planned-enhancements)

## Features

- Create, retrieve, update, and delete customer records
- Validate customer data using a Mongoose schema
- Enforce unique customer email addresses
- Paginate customer listings
- Search customers by first name, last name, or email
- Filter customers by status
- Sort customer listings by supported fields
- Check API availability with a health endpoint
- Apply Helmet and CORS middleware

## Technology Stack

| Component | Technology |
| --- | --- |
| Runtime | Node.js |
| API framework | Express |
| Database and ODM | MongoDB and Mongoose |
| Security middleware | Helmet |
| Cross-origin support | CORS |

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB connection URI

### Installation

1. Clone the repository and change into the project directory.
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

To run the server without Nodemon, use:

```bash
npm start
```

The default API address is `http://localhost:5001`.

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

### Customer Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/customers` | Create a customer |
| `GET` | `/api/customers` | Retrieve a paginated customer list |
| `POST` | `/api/customers/import` | Import customers from a CSV file |
| `GET` | `/api/customers/:id` | Retrieve a customer by ID |
| `PUT` | `/api/customers/:id` | Update a customer by ID |
| `DELETE` | `/api/customers/:id` | Delete a customer by ID |

### Customer List Query Parameters

| Parameter | Description | Default / Allowed Values |
| --- | --- | --- |
| `page` | Page number to return | `1` |
| `limit` | Number of customers per page | `10`, maximum `100` |
| `search` | Search first name, last name, and email | Any text |
| `status` | Filter by customer status | `active` or `inactive` |
| `sortBy` | Field used to sort results | `createdAt`, `firstName`, `lastName`, `email` |
| `order` | Sort direction | `asc` or `desc` (default) |

The customer list response includes the matching customer records and
pagination details: current page, page limit, total records, total pages, and
whether a next or previous page is available.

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

## Request Examples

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

### List customers

Retrieve the first 10 customers:

```http
GET /api/customers?page=1&limit=10
```

Retrieve the next page:

```http
GET /api/customers?page=2&limit=10
```

Search for customers whose first name, last name, or email contains `rahul`:

```http
GET /api/customers?page=1&limit=10&search=rahul
```

Retrieve only active customers:

```http
GET /api/customers?page=1&limit=10&status=active
```

Sort customers by first name in ascending order:

```http
GET /api/customers?page=1&limit=10&sortBy=firstName&order=asc
```

### Retrieve a customer

Replace `:id` with the customer's MongoDB document ID:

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

### Import customers from CSV

Send the CSV file as `multipart/form-data` with the field name `space`.

```text
POST /api/customers/import
```

Required CSV columns:

| Column | Required | Description |
| --- | --- | --- |
| `firstName` | Yes | Customer first name |
| `lastName` | Yes | Customer last name |
| `email` | Yes | Unique, valid email address |
| `phone` | No | Customer phone number |

Example CSV file:

```csv
firstName,lastName,email,phone
Rahul,Sharma,rahul@gmail.com,9876543210
Priya,Verma,priya@gmail.com,9876543211
Sneha,Patel,sneha@gmail.com,
```

The import response summarizes:

- Total rows processed
- Customers imported
- Invalid rows
- Duplicate emails
- Validation and duplicate details for each affected row

## API Screenshots

### Customer CRUD

| Operation | Screenshot |
| --- | --- |
| Create a customer | ![Postman response for creating a customer](img/image.png) |
| List customers | ![Postman response for listing customers](img/image-1.png) |
| Retrieve a customer by ID | ![Postman response for retrieving a customer by ID](img/image-2.png) |
| Update a customer | ![Postman response for updating a customer](img/image-3.png) |
| Delete a customer | ![Postman response for deleting a customer](img/image-4.png) |

### Pagination, Search, Filtering, and Sorting

| Test | Screenshot |
| --- | --- |
| First page, 10 customers | ![Paginated customer results for page 1](img/pagination/image.png) |
| Second page, 10 customers | ![Paginated customer results for page 2](img/pagination/image-2.png) |
| First page, 20 customers | ![Paginated customer results with a limit of 20](img/pagination/image-3.png) |
| Search by name or email | ![Customer search results](img/pagination/image-4.png) |
| Filter by active status | ![Customer results filtered by active status](img/pagination/image-5.png) |
| Sort by first name ascending | ![Customer results sorted by first name](img/pagination/image-6.png) |

### CSV Import in Postman

1. Create a `POST` request for `/api/customers/import`.
2. Open the **Body** tab and select **form-data**.
3. Set the key to `space`.
4. Change the key type to **File**.
5. Select the CSV file.
6. Click **Send**.

![Postman CSV import configuration](img/importCSV/image.png)

## Planned Enhancements

- Add idempotency support for customer creation
- Improve structured logging and retry handling
- Expand automated API tests
