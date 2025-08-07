import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { getChatId, listenToMessages } from "./chatService";

const ChatBox = ({ farmerId }) => {
  const { user } = useSelector((state) => state.auth); // Assuming user has `uid`
  const [messages, setMessages] = useState([]);

  const chatId = getChatId(user.uid, farmerId);

  useEffect(() => {
    const unsubscribe = listenToMessages(chatId, setMessages);
    return () => unsubscribe();
  }, [chatId]);

  return (
    <div className="border p-2 rounded w-full max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-2">Chat with Farmer</h2>

      <MessageList messages={messages} currentUserId={user.uid} />
      <MessageInput chatId={chatId} senderId={user.uid} />
    </div>
  );
};

export default ChatBox;
