# Customer Management and Import API

## Overview

An e-commerce client needs to migrate customer records from an existing
Excel/CSV system into a MERN application. The source data may include:

- Duplicate email addresses
- Missing phone numbers
- Invalid email formats
- Thousands of customer records
- Occasional database failures

This project extends the base application with customer management, CSV
import, pagination, and production reliability features.

## Requirements

### 1. Customer Management APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/customers` | Create a customer |
| `GET` | `/api/customers` | Get all customers |
| `GET` | `/api/customers/:id` | Get a customer by ID |
| `PUT` | `/api/customers/:id` | Update a customer |
| `DELETE` | `/api/customers/:id` | Delete a customer |

### 2. Pagination

Customer lists must be paginated rather than returned in a single response.
For example:

```http
GET /api/customers?page=1&limit=10
```

The response should include:

- The customers for the requested page
- The current page
- The total number of customer records
- The total number of pages

### 3. CSV Customer Import

Create the following endpoint:

```http
POST /api/customers/import
```

The import process should:

1. Accept customer data in CSV format.
2. Validate every CSV record.
3. Identify duplicate email addresses.
4. Separate valid and invalid records.
5. Save valid customers to MongoDB.
6. Return an import summary containing the number of:
   - Total records
   - Valid records
   - Invalid records
   - Imported records
   - Duplicate records

### 4. Production Reliability

Implement the following reliability features:

- Centralized error handling
- Structured logging
- Duplicate prevention
- Idempotency for customer creation
- Retry handling for temporary external API failures

## Implementation Guidance

Complete the implementation in stages rather than writing all components at
once:

1. **Data model**

   Decide which fields are required and define the appropriate database
   constraints.

2. **CRUD APIs**

   Separate routing, controllers, and service logic.

3. **Pagination**

   Use MongoDB's `skip()` and `limit()` operations to retrieve records.

4. **CSV processing**

   Use a Node.js CSV parsing package, such as `csv-parser`, and validate each
   row before insertion.

5. **Reliability**

   Decide how to handle partial failures during CSV imports and retryable
   database or external API errors.

6. **Testing**

   Test successful and unsuccessful scenarios with Postman or another API
   testing tool.