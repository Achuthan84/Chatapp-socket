import React, { useState, useContext } from "react";
import api from "../api/axio";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      auth?.setUser(user);
      navigate("/");
    } catch (err: any) {
      setError(err?.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="p-6 bg-white rounded shadow w-full max-w-sm">
        <h2 className="text-lg font-semibold mb-4">Login</h2>
        {error && <div className="text-sm text-red-500 mb-2">{error}</div>}
        <input className="w-full p-2 mb-3 border rounded" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full p-2 mb-3 border rounded" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
      </form>
    </div>
  );
};

export default Login;
