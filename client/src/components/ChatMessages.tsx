import React, { useRef, useEffect } from "react";
import type { Message as MessageType, ChatUser } from "../types";
import Message from "./Message";

const ChatMessages: React.FC<{
  messages: MessageType[];
  selectedUser: ChatUser | null;
  currentUserId?: string | null;
  isLoading?: boolean;
}> = ({ messages, selectedUser, currentUserId, isLoading }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // scroll to bottom when messages change
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  return (
    <div ref={containerRef} className="flex-1 overflow-auto p-4 bg-gray-50 dark:bg-gray-900">
      {!selectedUser ? (
        <div className="text-center text-gray-500 mt-20">Select a user to view chat</div>
      ) : isLoading ? (
        <div className="text-center text-gray-500 mt-20">Loading messages...</div>
      ) : messages.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">No messages yet. Say hello 👋</div>
      ) : (
        messages.map((m) => {
          const senderId = typeof m.sender === 'object' ? (m.sender._id || (m.sender as any).id) : m.sender;
          return (
            <div key={m._id} className="mb-2">
              <Message message={m} isOwn={String(senderId) === String(currentUserId)} />
            </div>
          );
        })
      )}
      <div ref={bottomRef} />
    </div>
  );
};

export { ChatMessages };
export default ChatMessages;
