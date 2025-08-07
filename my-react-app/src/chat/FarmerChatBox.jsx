// src/components/chat/FarmerChatBox.jsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { getChatId, listenToMessages } from "./chatService";
import { useNavigate, useParams } from "react-router-dom";

const FarmerChatBox = () => {
  const { user } = useSelector((state) => state.auth);
  const { farmerUid } = useParams();
  const [messages, setMessages] = useState([]);
  const naviagte = useNavigate();
  const chatId = getChatId(user.consumerId, user.uid);

  useEffect(() => {
    const unsubscribe = listenToMessages(chatId, setMessages);
    return () => unsubscribe();
  }, [chatId]);

  return (
    <div className="border p-2 rounded w-full max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-2">Chat with Consumer</h2>
      <button
        onClick={() => naviagte(-1)} // 👈 go back to previous page
        className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Close
      </button>
      <MessageList messages={messages} currentUserId={user.uid} />
      <MessageInput chatId={chatId} senderId={user.uid} />
    </div>
  );
};

export default FarmerChatBox;
