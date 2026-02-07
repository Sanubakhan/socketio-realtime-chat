import { useState } from "react";
import socket from "./socket";

const JoinChat = ({ setUsername, setJoined }) => {
  const [name, setName] = useState("");

  const handleJoin = () => {
      console.log("JOIN CLICKED", name);
    if (!name.trim()) {
      alert("Please enter a username");
      return;
    }
    setUsername(name);
    socket.emit("join", name);
    setJoined(true);
    setName("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleJoin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-zinc-900 p-8 rounded-2xl shadow-xl w-87.5">
        
        <h1 className="text-white text-2xl font-semibold text-center mb-6">
          Join the Chat
        </h1>

        <input
          type="text"
          placeholder="Enter username"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full px-4 py-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-purple-500 mb-4"
          autoFocus
        />

        <button
          onClick={handleJoin}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium transition"
        >
          Join
        </button>

      </div>
    </div>
  );
};

export default JoinChat;
