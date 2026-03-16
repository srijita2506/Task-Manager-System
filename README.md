# Team Task Manager API

A simple REST API for managing team tasks built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT
- Task management (CRUD operations)
- Role-based access (users can only modify their own tasks)
- Task status tracking (todo, in-progress, done)

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token

### Tasks (Protected Routes)
- `POST /tasks` - Create a new task
- `GET /tasks` - Get all tasks (optional ?status= filter)
- `GET /tasks/:id` - Get a single task
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd team-task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the root directory:
   ```
   MONGO_URI=mongodb://localhost:27017/team-task-manager
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your local machine.

5. **Run the application**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## Testing

### Using Postman
1. Import the `TeamTaskManager.postman_collection.json` file into Postman
2. Set the `base_url` variable to `http://localhost:5000`
3. Start with user registration, then login to get JWT token
4. Set the `jwt_token` and `user_id` variables from the login response
5. Test all task endpoints

### Manual Testing with curl

#### Register a user:
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Create a task (replace TOKEN with actual JWT):
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Test Task",
    "description": "This is a test task",
    "status": "todo",
    "assignedTo": "USER_ID"
  }'
```

#### Get all tasks:
```bash
curl -X GET http://localhost:5000/tasks \
  -H "Authorization: Bearer TOKEN"
```

## Project Structure

```
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── taskController.js    # Task CRUD operations
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   ├── User.js              # User schema
│   └── Task.js              # Task schema
├── routes/
│   ├── auth.js              # Auth routes
│   └── tasks.js             # Task routes
├── .env                     # Environment variables
├── package.json             # Dependencies and scripts
├── server.js                # Main application file
└── README.md                # This file
```

## Deployment

This API can be deployed to platforms like Railway, Render, or Heroku. Make sure to set the environment variables in your deployment platform.

## License

ISC