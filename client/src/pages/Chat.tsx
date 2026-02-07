import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { SocketContext } from "../context/SocketContext";
import { UserList } from "../components/UserList";
import { ChatHeader } from "../components/ChatHeader";
import { ChatMessages } from "../components/ChatMessages";
import { ChatInput } from "../components/ChatInput";
import useUsers from "../hooks/useUsers";
import useMessages from "../hooks/useMessages";
import type { ContextAuth } from "../types";

export default function Chat() {
  const { user: currentUser } = useContext(AuthContext) as ContextAuth;
  const socket = useContext(SocketContext);

  const {
    users,
    selectedUser,
    setSelectedUser,
    onlineUsers,
    loadingUsers,
    handleSearch,
  } = useUsers(currentUser, socket);

  const {
    messages,
    setMessages,
    loadingMessages,
    handleSendMessage,
  } = useMessages(currentUser, selectedUser, socket);

  const sendingMessage = false;

  // Ensure we emit join when socket connects or reconnects
  useEffect(() => {
    if (!socket) return;
    const connectHandler = () => {
      if (currentUser?._id) socket.emit('join', currentUser._id);
    };
    socket.on('connect', connectHandler);
    socket.on('reconnect', connectHandler as any);
    // emit immediately if already connected
    if (socket.connected && currentUser?._id) socket.emit('join', currentUser._id);
    return () => {
      socket.off('connect', connectHandler);
      socket.off('reconnect', connectHandler as any);
    };
  }, [socket, currentUser?._id]);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Left Sidebar - User List */}
      <div className="hidden lg:flex h-full">
        <UserList
          users={users}
          selectedUserId={selectedUser?._id || null}
          onSelectUser={setSelectedUser}
          onSearch={handleSearch}
          isLoading={loadingUsers}
        />
      </div>

      {/* Right Panel - Chat */}
      <div className="flex-1 flex flex-col">
        <ChatHeader user={selectedUser} />
        <ChatMessages
          messages={messages}
          selectedUser={selectedUser}
          currentUserId={currentUser?._id}
          isLoading={loadingMessages}
        />
        {selectedUser && (
          <ChatInput
            onSendMessage={handleSendMessage}
            isLoading={sendingMessage}
          />
        )}
      </div>

      {/* Mobile User List Modal */}
      <div className="fixed lg:hidden inset-0 z-50 pointer-events-none">
        {/* Can add mobile drawer here */}
      </div>
    </div>
  );
}
