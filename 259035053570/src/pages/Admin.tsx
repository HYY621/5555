import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminDashboard } from '@/components/AdminDashboard';
import { useAuth } from '@/hooks/useAuth';
import { useRegistrationData } from '@/hooks/useRegistrationData';

export default function Admin() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const { registrations, getRegistrationStats } = useRegistrationData();
  const [stats, setStats] = useState({ total: 0, today: 0 });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin-login');
    } else {
      setStats(getRegistrationStats());
    }
  }, [isAuthenticated, navigate, getRegistrationStats]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-amber-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">画扇雅集 - 报名管理</h1>
        <button 
          onClick={logout}
          className="bg-white text-amber-900 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          退出登录
        </button>
      </header>
      
      <main className="container mx-auto p-6">
        <AdminDashboard 
          stats={stats} 
          registrations={registrations} 
        />
      </main>
    </div>
  );
}