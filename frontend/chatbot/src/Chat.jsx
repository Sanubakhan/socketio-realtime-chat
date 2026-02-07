import { useState, useEffect, useRef } from "react";
import socket from "./socket";

const ChatUI = ({ username = "You" }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState("");
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };
const joinedRef = useRef(false);

useEffect(() => {
  if (joinedRef.current) return;

  socket.emit("join", username);
  joinedRef.current = true;

  socket.on("receive_message", (data) => {
    setMessages((prev) => [...prev, data]);
  });

  socket.on("userJoined", (data) => {
    setMessages((prev) => [
      ...prev,
      { user: "System", text: `${data.username} joined the chat`, isSystem: true, type: "join" },
    ]);
  });

  socket.on("userLeft", (data) => {
    setMessages((prev) => [
      ...prev,
      { user: "System", text: `${data.username} left the chat`, isSystem: true, type: "leave" },
    ]);
  });
  socket.on("userTyping", (data) => {
  setIsTyping(data.username);
});

socket.on("userStopTyping", () => {
  setIsTyping("");
});


  return () => {
    socket.off("receive_message");
    socket.off("userJoined");
    socket.off("userLeft");
    socket.off("userTyping");
    socket.off("userStopTyping");
 
  };
}, [username]);


  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Scroll to bottom on mount
  useEffect(() => {
    scrollToBottom();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const messageData = {
      user: username,
      text: input,
      timestamp: new Date().toISOString(),
    };

    socket.emit("sendMessage", messageData);
     
    socket.emit("stop_typing");
    setInput("");
  };

  const handleLeaveChat = () => {
    socket.emit("leave", username);
    window.location.reload();
  };

  return (
    <div className="h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-purple-900 to-black p-4">
      
      {/* Chat Container */}
      <div className="w-full max-w-4xl h-162.5 bg-linear-to-b from-zinc-900 to-black rounded-3xl shadow-2xl flex flex-col border border-purple-500/20 backdrop-blur-sm">

        {/* Header */}
        <div className="p-5 border-b border-zinc-800/50 bg-zinc-900/50 backdrop-blur-md rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white text-xl font-bold tracking-tight">
                💬 Chat Room
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-xs text-purple-400">
                  Logged in as <span className="font-semibold">{username}</span>
                </p>
                {isTyping && (
                  <p className="text-xs text-green-400 animate-pulse font-medium">
                    • {isTyping} is typing...
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={handleLeaveChat}
              className="px-4 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm font-medium transition border border-red-500/30"
            >
              Leave
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={messagesContainerRef} className="flex-1 p-6 space-y-4 overflow-y-auto chat-messages">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-zinc-500 text-sm">No messages yet. Start the conversation! 🚀</p>
            </div>
          ) : (
            messages.map((msg, index) => {
              const isOwnMessage = msg.username === username;
              const isSystemMessage = msg.isSystem;

              if (isSystemMessage) {
                const isJoin = msg.type === "join";
                return (
                  <div key={index} className="flex justify-center animate-fadeIn">
                    <div className={`px-5 py-2 rounded-full text-xs font-medium shadow-lg ${
                      isJoin 
                        ? "bg-green-600/20 text-green-400 border border-green-500/30" 
                        : "bg-red-600/20 text-red-400 border border-red-500/30"
                    }`}>
                      <span className="mr-1">{isJoin ? "✅" : "👋"}</span>
                      {msg.text}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  className={`flex ${isOwnMessage ? "justify-end" : "justify-start"} animate-fadeIn`}
                >
                  <div className={`max-w-[70%] ${isOwnMessage ? "items-end" : "items-start"} flex flex-col`}>
                    {!isOwnMessage && (
                      <span className="text-xs text-purple-400 mb-1 px-2 font-medium">
                        {msg.user}
                      </span>
                    )}
                    <div
                      className={`px-5 py-3 rounded-2xl shadow-lg ${
                        isOwnMessage
                          ? "bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-br-sm"
                          : "bg-zinc-800/90 text-zinc-100 rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm leading-relaxed wrap">{msg.text}</p>
                    </div>
                   {!isOwnMessage && (
  <span className="text-xs text-purple-400 mt-1 px-2 font-medium">
    {msg.username}
  </span>
)}

                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-zinc-800/50 bg-zinc-900/30 backdrop-blur-md rounded-b-3xl">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                socket.emit("typing", { username });
                if (window.typingTimeout) clearTimeout(window.typingTimeout);
                window.typingTimeout = setTimeout(() => {
                  socket.emit("stop_typing");
                }, 800);
              }}

              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-5 py-3 rounded-xl bg-zinc-800/50 text-white placeholder-zinc-500 outline-none border border-zinc-700/50 focus:border-purple-500/50 transition text-sm"
              autoFocus
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="px-6 py-3 rounded-xl bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-zinc-700 disabled:to-zinc-700 text-white font-medium transition shadow-lg disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ChatUI;
