import { useEffect, useState } from "react";
import api from "../api/axio";
import type { Message as MessageType, User } from "../types";

export default function useMessages(currentUser: User | null | undefined, selectedUser: { _id: string } | null, socket: any) {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // Fetch messages when selected user changes
  useEffect(() => {
    if (!selectedUser || !currentUser?._id) return;

    const fetchMessages = async () => {
      setLoadingMessages(true);
      try {
        const response = await api.get(`/messages/${selectedUser._id}`);
        setMessages(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("useMessages: failed to fetch messages", error);
        setMessages([]);
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchMessages();
  }, [selectedUser?._id, currentUser?._id]);

  // Listen for incoming messages and show push notification
  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message: MessageType) => {
      setMessages((prev) => [...prev, message]);

      // Show push notification if window is not focused
      if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
        const senderName = typeof message.sender === 'object' ? (message.sender as any).username : 'Unknown';
        const notifText = message.text || (message.fileUrl ? '📎 File received' : 'Message received');
        new Notification(`New message from ${senderName}`, {
          body: notifText,
          badge: '💬',
          tag: `chat-${message._id}`,
        });
      }
    };

    socket.on("receive-message", handleReceiveMessage);
    return () => socket.off("receive-message", handleReceiveMessage);
  }, [socket]);

  const handleSendMessage = async (text: string, file: File | null) => {
    if (!selectedUser || !currentUser?._id || (!text.trim() && !file)) return;

    try {
      const form = new FormData();
      form.append("receiverId", selectedUser._id);
      form.append("text", text);
      if (file) form.append("file", file);

      const response = await api.post("/messages", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const newMessage: MessageType = response.data;
      setMessages((prev) => [...prev, newMessage]);
    } catch (err) {
      console.error("useMessages: failed to send message", err);
    }
  };

  return {
    messages,
    setMessages,
    loadingMessages,
    handleSendMessage,
  } as const;
}
