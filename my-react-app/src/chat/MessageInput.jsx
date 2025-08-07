import React, { useState } from "react";
import { sendMessage } from "./chatService";

const MessageInput = ({ chatId, senderId }) => {
  const [text, setText] = useState("");

  const handleSend = async () => {
    if (text.trim()) {
      await sendMessage(chatId, senderId, text);
      setText("");
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input
        className="border rounded px-2 py-1 flex-1"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message..."
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSend();
        }}
      />
      <button
        onClick={handleSend}
        className="bg-green-500 text-white px-3 py-1 rounded"
      >
        Send
      </button>
    </div>
  );
};

export default MessageInput;
