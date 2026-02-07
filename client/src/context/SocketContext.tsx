import { createContext } from "react";
import { io, Socket } from "socket.io-client";

// Create socket instance connected to backend
export const socket: Socket = io("http://localhost:5000", { 
  autoConnect: true,
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: Infinity,
  transports: ['websocket', 'polling']
});

// Log socket events for debugging
socket.on('connect', () => {
  console.log('[Socket] Connected:', socket.id);
});

socket.on('disconnect', (reason) => {
  console.warn('[Socket] Disconnected:', reason);
});

socket.on('reconnect', (attempt) => {
  console.log('[Socket] Reconnected after attempt', attempt);
});

socket.on('error', (error) => {
  console.error('[Socket] Error:', error);
});

// Context provides the socket instance
export const SocketContext = createContext<Socket>(socket);

export default SocketContext;
