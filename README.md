👇

📘 Task Manager API

A simple backend application built with Node.js, Express, and MongoDB Atlas that allows users to manage tasks.
It demonstrates how to connect a Node.js backend to a cloud database, perform CRUD operations, and expose a RESTful API.

🚀 Features

Create a new task

View all tasks

View a specific task by ID

Update an existing task

Delete a task

Error handling with custom middleware

MongoDB Atlas integration with Mongoose

🧱 Technologies Used

Node.js – runtime environment

Express.js – web framework

MongoDB Atlas – cloud NoSQL database

Mongoose – MongoDB object modeling

dotenv – environment variable management

Nodemon – development server auto-restart

⚙️ Setup Instructions
1️⃣ Clone or download this project
git clone <your-repo-link>
cd task-manager-api

2️⃣ Install dependencies
npm install

3️⃣ Configure environment variables

Create a file named .env in the root directory and add:

MONGO_URI=your_mongodb_connection_string
PORT=5000

4️⃣ Run the server

Start the app in development mode:

npm run dev


or run manually:

node server.js


When it runs successfully, you’ll see:

✅ Connected to MongoDB Atlas
🚀 Server running on port 5000

🧪 API Endpoints
Method	Endpoint	Description
GET	/api/tasks	Get all tasks
GET	/api/tasks/:id	Get a task by ID
POST	/api/tasks	Create a new task
PUT	/api/tasks/:id	Update a task by ID
DELETE	/api/tasks/:id	Delete a task by ID
🧰 Example Task JSON
{
  "title": "Complete Node.js Assignment",
  "description": "Implement and test CRUD API for tasks",
  "completed": false
}

📸 Testing

Use Postman to test all API endpoints.
Include screenshots of successful GET, POST, PUT, and DELETE requests.

💡 Bonus Ideas

Validate task titles (prevent empty fields)

Add route to mark all tasks as completed

Add query filters (e.g. /api/tasks?completed=true)