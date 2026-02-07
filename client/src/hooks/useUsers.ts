import { useEffect, useState, useCallback } from "react";
import api from "../api/axio";
import type { ChatUser, User } from "../types";

export default function useUsers(currentUser: User | null | undefined, socket: any) {
  const [users, setUsers] = useState<ChatUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Fetch all users on mount / when currentUser becomes available
  useEffect(() => {
    const fetchUsers = async () => {
      if (!currentUser?._id) return;
      setLoadingUsers(true);
      try {
        const response = await api.get("/users/search?q=.");
        const allUsers = Array.isArray(response.data) ? response.data : [response.data];

        const filteredUsers: ChatUser[] = allUsers
          .filter((u: User) => u._id !== currentUser._id)
          .map((u: User) => ({ ...u, isOnline: onlineUsers.includes(u._id) }));

        setUsers(filteredUsers);
        if (filteredUsers.length > 0 && !selectedUser) {
          setSelectedUser(filteredUsers[0]);
        }
      } catch (err) {
        console.error("useUsers: failed to fetch users", err);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser?._id]);

  // Socket: online users
  useEffect(() => {
    if (!socket) return;
    const handler = (ids: string[]) => setOnlineUsers(ids);
    socket.on("online-users", handler);
    return () => socket.off("online-users", handler);
  }, [socket]);

  // Update online status when onlineUsers changes
  useEffect(() => {
    if (onlineUsers.length === 0) return;
    setUsers((prev) => prev.map((u) => ({ ...u, isOnline: onlineUsers.includes(u._id) })));
    setSelectedUser((prev) => (prev ? { ...prev, isOnline: onlineUsers.includes(prev._id) } : null));
  }, [onlineUsers]);

  const handleSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        try {
          const response = await api.get("/users/search?q=.");
          const allUsers = Array.isArray(response.data) ? response.data : [response.data];
          const filteredUsers: ChatUser[] = allUsers
            .filter((u: User) => u._id !== currentUser?._id)
            .map((u: User) => ({ ...u, isOnline: onlineUsers.includes(u._id) }));
          setUsers(filteredUsers);
        } catch (err) {
          console.error("useUsers: search failed", err);
        }
        return;
      }

      try {
        const response = await api.get(`/users/search?q=${encodeURIComponent(query)}`);
        const searchResults = Array.isArray(response.data) ? response.data : [response.data];
        const filteredUsers: ChatUser[] = searchResults
          .filter((u: User) => u._id !== currentUser?._id)
          .map((u: User) => ({ ...u, isOnline: onlineUsers.includes(u._id) }));
        setUsers(filteredUsers);
      } catch (err) {
        console.error("useUsers: search failed", err);
      }
    },
    [currentUser?._id, onlineUsers]
  );

  return {
    users,
    selectedUser,
    setSelectedUser,
    onlineUsers,
    loadingUsers,
    handleSearch,
  } as const;
}
