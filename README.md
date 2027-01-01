# Task Manager – MERN Stack Application

## Project Description
Task Manager is a full-stack web application developed using the MERN stack. It helps users manage their daily tasks by adding, viewing, editing, deleting, and marking tasks as completed.

## Features
- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Undo completed tasks
- Input validation
- Error handling
- MongoDB data persistence

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
TaskManager/
├── src/
│   ├── Components/
│   │   ├── Header.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskList.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── TaskRoutes.js
│   ├── server.js
│   └── package.json
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ggaddam617-del/Task-Manager-MERN.git
cd Task-Manager-MERN
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

### 5. Start the Backend

From the backend folder:

```bash
npm run dev
```

### 6. Start the Frontend

Open another terminal in the project root folder:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## Testing

The following functionalities were tested:

- Adding a task
- Editing a task
- Deleting a task
- Marking a task as completed
- Input validation for empty tasks
- Checking data persistence after refreshing
- Testing error handling when the backend is unavailable

## Code0 Usage

Code0 VS Code extension was used during development to assist with code review, input validation, and error handling improvements.

The suggested changes were reviewed and tested independently to verify the application functionality.

## Future Improvements

- User authentication
- Task categories and priorities
- Due dates and reminders
- Improved responsive design

## Author

Dharani Goud