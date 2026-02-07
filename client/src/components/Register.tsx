import React, { useState } from "react";
import api from "../api/axio";
import { useNavigate } from "react-router-dom";

const Register: React.FC = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", { username, email, password });
      navigate("/login");
    } catch (err: any) {
      setError(err?.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="p-6 bg-white rounded shadow w-full max-w-sm">
        <h2 className="text-lg font-semibold mb-4">Register</h2>
        {error && <div className="text-sm text-red-500 mb-2">{error}</div>}
        <input className="w-full p-2 mb-3 border rounded" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input className="w-full p-2 mb-3 border rounded" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full p-2 mb-3 border rounded" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-green-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default Register;
