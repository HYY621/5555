import { Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';
import { EventDetails } from "@/components/EventDetails";
import { RegistrationForm } from "@/components/RegistrationForm";

function AdminLogin({ onLogin }: { onLogin: (password: string) => boolean }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const success = onLogin(password);
    if (!success) {
      setError("密码错误，请重试");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm text-center">{error}</p>
      )}
      <button
        type="submit"
        className="w-full bg-amber-900 text-white py-2 px-4 rounded-md hover:bg-amber-800 transition-colors"
      >
        登录
      </button>
    </form>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("admin123"); // 模拟管理员密码

  const login = (password: string) => {
    if (password === adminPassword) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, login, logout }}
    >
      <Routes>
        <Route path="/" element={
          <div className="min-h-screen bg-amber-50">
            <EventDetails />
            <RegistrationForm />
          </div>
        } />
        <Route 
          path="/admin" 
          element={isAuthenticated ? <Admin /> : <Navigate to="/admin-login" />} 
        />
        <Route 
          path="/admin-login" 
          element={
            <div className="flex items-center justify-center min-h-screen bg-amber-50">
              <div className="bg-white p-8 rounded-lg shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-amber-900">管理员登录</h2>
                <AdminLogin onLogin={login} />
              </div>
            </div>
          } 
        />
      </Routes>
    </AuthContext.Provider>
  );
}