const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // frontend
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

socket.on("join", (username) => {
  if (socket.hasJoined) return;

  socket.hasJoined = true;
  socket.username = username;

  console.log(`${username} joined the chat`);
  socket.broadcast.emit("userJoined", { username });
});


  socket.on("sendMessage", (messageData) => {
    console.log(`${socket.username}: ${messageData.text}`);

    io.emit("receive_message", {
      username: socket.username,
      text: messageData.text,
      timestamp: new Date().toISOString(),
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);

    if (socket.username) {
      socket.broadcast.emit("userLeft", {
        username: socket.username,
        text: `${socket.username} has left the chat`,
      });
    }
  });
  socket.on("typing", () => {
  if (!socket.username) return;

  socket.broadcast.emit("userTyping", {
    username: socket.username,
  });
});

socket.on("stop_typing", () => {
  if (!socket.username) return;

  socket.broadcast.emit("userStopTyping");
});
  
});



server.listen(3000, () => {
  console.log("Server running on port 3000");
});
