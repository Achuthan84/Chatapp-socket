// User and Message interfaces
export interface User {
  _id: string;
  username: string;
  email: string;
  avatar?: string;
  createdAt?: string;
}

export interface Message {
  _id: string;
  sender: string | User;
  receiver: string | User;
  text?: string;
  // backend sometimes returns `fileurl` (lowercase) — accept both
  fileUrl?: string;
  fileurl?: string;
  seen?: boolean;
  createdAt: string;
}

export interface ChatUser extends User {
  isOnline?: boolean;
  lastMessageTime?: string;
}

export interface ContextAuth {
  user: User | null;
  setUser: (user: User | null) => void;
}
