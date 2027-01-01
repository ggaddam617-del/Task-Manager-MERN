# Task Manager – MERN Stack Application

## Project Description

Task Manager is a full-stack web application developed using the MERN stack. It helps users manage daily tasks by adding, viewing, editing, deleting, and marking tasks as completed.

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
├── TaskManager.png
├── package.json
└── README.md
```

## Application Screenshot

![Task Manager Screenshot](TaskManager.png)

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

`http://localhost:5173`

## Testing

The following functionalities were tested:

- Adding a task
- Viewing all tasks
- Editing a task
- Deleting a task
- Marking a task as completed
- Undoing completed tasks
- Input validation for empty tasks
- Checking data persistence after refreshing
- Testing error handling when the backend is unavailable
- Verifying backend API availability

## Code0 Usage

Code0 VS Code extension was used during application development.

### Development Activities

1. **Input Validation:** Used Code0 to improve task input validation and prevent empty task submissions.

2. **API Error Handling:** Used Code0 to improve the `getErrorMessage()` function in `App.jsx`, handling client errors, server errors, and network connection failures.

### Independent Verification

- Tested empty and valid task submissions.
- Stopped the backend to verify the network error message.
- Restarted the backend and verified that the application reconnected successfully.
- Tested the main task management features independently.

Code0 suggestions were reviewed and tested to verify the expected application behaviour.

## Known Limitations

- The application currently runs locally and is not deployed online.
- Users need to configure their own MongoDB connection string.
- User authentication is not currently implemented.

## Future Improvements

- User authentication
- Task categories and priorities
- Due dates and reminders
- Improved responsive design

## Author

Dharani Goud