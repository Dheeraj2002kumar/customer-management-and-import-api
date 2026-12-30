# GitHub Project Board

## GitHub Project Settings

Use the following values when configuring the project.

### Project Name

```text
Customer Management and Import API
```

### Short Description

```text
Development board for a MERN customer management API with CRUD operations,
pagination, CSV imports, validation, and production reliability features.
```

### README

Copy the following content into the project's README field:

```markdown
# Customer Management and Import API

Track the implementation of the customer management and CSV import application.

## Goals

- Build complete customer CRUD APIs
- Add pagination for large customer lists
- Import, validate, and store CSV customer records
- Prevent duplicate customer emails
- Implement centralized error handling and retry behavior
- Test success and failure scenarios

## Workflow

| Status | Purpose |
| --- | --- |
| **Backlog** | Tasks identified but not ready to start |
| **Ready** | Clearly defined tasks ready for implementation |
| **Processing** | Tasks currently under development |
| **Review** | Completed tasks awaiting testing or code review |
| **Done** | Tasks that passed review and testing |

## Definition of Done

A task is complete only when it has been implemented, tested, reviewed, and
documented where required.
```

### Default Repository

Set the default repository to:

```text
Dheeraj2002kumar/customer-management-and-import-api
```

If a repository with this name has not been created yet, create the GitHub
repository first and then select it here.

### Visibility

- Keep the project **Private** during development.
- Change the visibility to **Public** only if the project is intended for public
  sharing.

Use the following columns to manage the implementation workflow:

| Status | Purpose |
| --- | --- |
| **Backlog** | Features and tasks that have been identified but not started |
| **Ready** | Tasks that are clearly defined and ready to be implemented |
| **Processing** | Tasks currently being developed |
| **Review** | Tasks completed by development and awaiting testing or code review |
| **Done** | Tasks that passed review and testing |

## Recommended Board Setup

Create a GitHub Projects board with these fields:

- **Status:** Backlog, Ready, Processing, Review, Done
- **Priority:** High, Medium, Low
- **Task Type:** Feature, API, Database, Testing, Documentation

## Suggested Tasks

### Backlog

- Define the customer data model
- Decide required fields and database constraints
- Plan import validation rules
- Design the import summary response
- Decide retry and idempotency behavior

### Ready

- Create the customer model
- Add centralized error handling
- Add structured logging
- Create Customer CRUD routes
- Add MongoDB pagination
- Implement CSV upload and parsing
- Add duplicate email prevention
- Implement idempotent customer creation
- Add retry handling for temporary failures
- Add API testing documentation

### Processing

Move a task here when development begins. Keep only tasks actively being worked
on in this column.

### Review

Move completed tasks here for testing and code review. Review:

- API behavior
- Validation rules
- Error responses
- Pagination values
- Duplicate handling
- Database failure handling
- CSV import results

### Done

Move tasks here after they pass testing and review.

## Task Breakdown

### Customer CRUD APIs

- [x] Create the customer data model
- [x] Implement `POST /api/customers`
- [x] Implement `GET /api/customers`
- [x] Implement `GET /api/customers/:id`
- [x] Implement `PUT /api/customers/:id`
- [x] Implement `DELETE /api/customers/:id`

### Pagination

- [ ] Accept `page` and `limit` query parameters
- [ ] Apply MongoDB `skip()` and `limit()` operations
- [ ] Return the current page
- [ ] Return the total record count
- [ ] Return the total page count
- [ ] Validate invalid pagination values

### CSV Import

- [ ] Create `POST /api/customers/import`
- [ ] Accept CSV file uploads
- [ ] Parse CSV records
- [ ] Validate required fields and email formats
- [ ] Detect duplicate email addresses
- [ ] Separate valid and invalid records
- [ ] Insert valid records into MongoDB
- [ ] Return the import summary

### Production Reliability

- [ ] Add centralized error handling
- [ ] Add structured logging
- [ ] Add database duplicate prevention
- [ ] Add an idempotency key for customer creation
- [ ] Add retry handling for temporary failures
- [ ] Prevent partial or inconsistent import behavior

### Testing

- [x] Test customer creation
- [x] Test customer retrieval
- [x] Test customer updates
- [x] Test customer deletion
- [ ] Test pagination
- [ ] Test valid CSV records
- [ ] Test invalid CSV records
- [ ] Test duplicate CSV email addresses
- [ ] Test database and API failures

## Recommended Workflow

1. Move a task from **Backlog** to **Ready** when it is well defined.
2. Move a task to **Processing** when implementation starts.
3. Move it to **Review** after implementation is complete.
4. Test and review the task.
5. Move it to **Done** only after it passes verification.
