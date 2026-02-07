import React, { createContext, useState } from "react";

interface Notification {
  id: string;
  title: string;
  body?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  push: (n: Omit<Notification, "id">) => void;
  remove: (id: string) => void;
}

export const NotificationContext = createContext<NotificationContextType | null>(null);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const push = (n: Omit<Notification, "id">) => {
    const id = Date.now().toString();
    setNotifications((prev) => [{ id, ...n }, ...prev]);
  };

  const remove = (id: string) => setNotifications((prev) => prev.filter((p) => p.id !== id));

  return (
    <NotificationContext.Provider value={{ notifications, push, remove }}>
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;
