import { useState, useEffect } from 'react';

// 定义报名数据类型
export interface Registration {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  registeredAt: string;
}

// 自定义Hook用于管理报名数据
export function useRegistrationData() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  // 从本地存储加载数据
  useEffect(() => {
    try {
      const savedData = localStorage.getItem('fanPaintingRegistrations');
      if (savedData) {
        setRegistrations(JSON.parse(savedData));
      }
    } catch (error) {
      console.error('Failed to load registrations from localStorage:', error);
    }
  }, []);

  // 保存数据到本地存储
  useEffect(() => {
    try {
      localStorage.setItem(
        'fanPaintingRegistrations',
        JSON.stringify(registrations)
      );
    } catch (error) {
      console.error('Failed to save registrations to localStorage:', error);
    }
  }, [registrations]);

  // 添加新报名
  const addRegistration = (registration: Registration) => {
    setRegistrations(prev => [...prev, registration]);
  };

  // 获取报名统计
  const getRegistrationStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayCount = registrations.filter(
      reg => reg.registeredAt.startsWith(today)
    ).length;
    
    return {
      total: registrations.length,
      today: todayCount
    };
  };

  return {
    registrations,
    addRegistration,
    getRegistrationStats
  };
}