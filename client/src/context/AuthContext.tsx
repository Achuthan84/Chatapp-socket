import api from "../api/axio";
import { createContext, useEffect, useState } from "react";

interface UserData {
  _id: string;
  username?: string;
  email?: string;
}

interface AuthContextType {
  user: UserData | null;
  setUser: (user: UserData | null) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<UserData | null>(null);

  const getMe = async () => {
    try {
      const res = await api.get("/users/me");
      setUser(res.data);
    } catch {
      setUser(null);
    }
  };
  useEffect(() => {
    if (localStorage.getItem("token")) getMe();
  }, []);
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
