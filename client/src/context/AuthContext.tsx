import api from "../api/axio";
import { Children, createContext, useEffect, useState } from "react";

export const AuthContect = createContext<any>(null);

export const AuthProvider = ({ Children }: any) => {
  const [user, setUser] = useState<any>(null);

  const getMe = async () => {
    try {
      const res = await api.get("/user/me");
      setUser(res.data);
    } catch {
      setUser(null);
    }
  };
  useEffect(() => {
    if (localStorage.getItem("token")) getMe();
  }, []);
  return (
    <AuthContect.Provider value={{ user, setUser }}>
      {Children}
    </AuthContect.Provider>
  );
};
