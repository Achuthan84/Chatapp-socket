import React from "react";
import type { ChatUser } from "../types";

export const ChatHeader: React.FC<{ user: ChatUser | null }> = ({ user }) => {
  return (
    <div className="p-4 border-b bg-white dark:bg-gray-800 flex items-center">
      {user ? (
        <>
          <div className="w-10 h-10 rounded-full bg-gray-200 mr-3 overflow-hidden">
            {user.avatar ? <img src={user.avatar} alt={user.username} /> : <div className="p-2">{user.username?.charAt(0).toUpperCase()}</div>}
          </div>
          <div>
            <div className="font-semibold">{user.username}</div>
            <div className="text-xs text-gray-500">{user.isOnline ? "Online" : "Offline"}</div>
          </div>
        </>
      ) : (
        <div className="text-gray-500">Select a user to start chatting</div>
      )}
    </div>
  );
};

export default ChatHeader;
