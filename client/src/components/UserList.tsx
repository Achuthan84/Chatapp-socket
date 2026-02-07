import React from "react";
import type { ChatUser } from "../types";
import UserSearch from "./UserSearch";

interface Props {
  users: ChatUser[];
  selectedUserId: string | null;
  onSelectUser: (u: ChatUser) => void;
  onSearch: (q: string) => void;
  isLoading?: boolean;
}

export const UserList: React.FC<Props> = ({ users, selectedUserId, onSelectUser, onSearch, isLoading }) => {
  return (
    <div className="w-72 border-r bg-white dark:bg-gray-800">
      <div className="p-4">
        <h2 className="font-semibold">Users</h2>
        <UserSearch onSearch={onSearch} />
      </div>
      <div className="overflow-auto h-[calc(100vh-6rem)]">
        {isLoading ? (
          <div className="p-4">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="p-4 text-sm text-gray-500">No users found</div>
        ) : (
          users.map((u) => (
            <button
              key={u._id}
              onClick={() => onSelectUser(u)}
              className={`w-full text-left p-3 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-3 ${selectedUserId === u._id ? "bg-gray-100 dark:bg-gray-700" : ""}`}
            >
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                {u.avatar ? <img src={u.avatar} alt={u.username} className="w-10 h-10 rounded-full" /> : u.username?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="font-medium">{u.username}</div>
                <div className="text-xs text-gray-500">{u.email}</div>
              </div>
              <div>
                <span className={`w-3 h-3 rounded-full inline-block ${u.isOnline ? "bg-green-400" : "bg-gray-400"}`} />
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default UserList;
