import React, { useEffect, useRef } from "react";

const MessageList = ({ messages, currentUserId }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  return (
    <div className="h-64 overflow-y-auto mb-2 bg-gray-50 p-2 rounded">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`mb-1 p-2 rounded ${
            msg.senderId === currentUserId
              ? "bg-green-100 text-right ml-auto"
              : "bg-blue-100 text-left"
          }`}
        >
          <p className="text-xs text-gray-500">
            {msg.senderId === currentUserId ? "You" : "Farmer"}
          </p>

          <p className="text-sm">{msg.text}</p>
          <p className="text-[10px] text-gray-400">
            {msg.timestamp
              ?.toDate?.()
              .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageList;
