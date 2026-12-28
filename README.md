# Task Manager API

A RESTful Task Manager API built using Node.js,
Express.js, MongoDB and Mongoose.

## Features

- Create, Read, Update and Delete tasks
- Request validation
- Centralized error handling
- Pagination
- Filtering
- Searching
- Sorting
- API versioning
- Postman collection

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project:

```bash
cd Task-Manager-API
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_manager
```

## Run the Project

```bash
npm run dev
```

## Base URL

http://localhost:5000/api/v1/tasks

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/v1/tasks | Create task |
| GET | /api/v1/tasks | Get all tasks |
| GET | /api/v1/tasks/:id | Get single task |
| PUT | /api/v1/tasks/:id | Update task |
| DELETE | /api/v1/tasks/:id | Delete task |

## Query Parameters

- status
- priority
- search
- page
- limit
- sort

Example:

`/api/v1/tasks?status=Pending&priority=High`

## Status Codes

- 200: Success
- 201: Created
- 400: Bad Request
- 404: Not Found
- 500: Internal Server Error

## Postman Testing

Import the collection from the `postman` folder.

## Author

Yash Patel


## Peer Review

This project is submitted for peer review.

Please review:
- API endpoints
- Validation
- Error handling
- Code structure
- Database operations