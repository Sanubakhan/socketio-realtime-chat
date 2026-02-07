# Realtime Group Chat Application

This is a real-time group chat application built using Socket.IO and React.
The purpose of this project was to properly understand real-time communication,
event handling, and state management in a multi-user environment.

Instead of just following tutorials, this project focuses on solving real
Socket.IO problems like duplicate events, cleanup, and multi-browser behavior.

---

## Features

- Real-time messaging using Socket.IO
- Multiple users can join the same chat room
- User join and leave notifications
- Typing indicator when a user is typing
- Messages aligned by sender (own messages on right, others on left)
- Username displayed with messages
- Responsive and mobile-friendly UI
- Proper socket cleanup to avoid memory leaks and duplicate events

---

## Tech Stack

Frontend:
- React (Vite)
- Tailwind CSS
- Socket.IO Client

Backend:
- Node.js
- Express
- Socket.IO

---

## What This Project Focuses On

- Understanding how Socket.IO works with React
- Correct usage of `io.emit` vs `socket.broadcast.emit`
- Preventing duplicate socket listeners using `socket.off`
- Handling React StrictMode side effects
- Managing real-time state safely
- Building a clean chat UI that works on desktop and mobile

This project helped me understand Socket.IO at a practical level instead of just theory.

---

## Important Note

- Messages are not stored in a database
- Chat history exists only during the session
- Refreshing the page clears the messages

This is intentional, as the project focuses on real-time behavior rather than persistence.

---

## How to Run the Project Locally

### Backend
cd backend
npm install
npx nodemon server.js


## Frontend
cd frontend
npm install
npm run dev

## Frontend runs on:
http://localhost:5173

## Backend runs on:
http://localhost:3000

