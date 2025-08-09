import { useState } from 'react';
import { useRegistrationData } from '@/hooks/useRegistrationData';
import { toast } from 'sonner';

export function RegistrationForm() {
  const { addRegistration } = useRegistrationData();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '请输入您的姓名';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = '请输入您的联系电话';
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = '请输入有效的手机号码';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      addRegistration({
        id: Date.now().toString(),
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        notes: formData.notes,
        registeredAt: new Date().toISOString()
      });
      
      setSubmitted(true);
      setFormData({ name: '', phone: '', email: '', notes: '' });
      toast.success('报名成功！我们会尽快与您联系');
    } catch (error) {
      toast.error('报名失败，请稍后重试');
      console.error('Registration error:', error);
    }
  };

  if (submitted) {
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto bg-green-50 p-8 rounded-lg border border-green-200">
            <h2 className="text-3xl font-bold text-green-700 mb-4">报名成功！</h2>
            <p className="text-lg text-gray-700 mb-6">
              感谢您报名参加画扇雅集活动，我们会尽快与您联系确认详情。
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-amber-900 text-white px-6 py-3 rounded-md hover:bg-amber-800 transition-colors"
            >
              返回首页
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-amber-900 mb-10">活动报名</h2>
        
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md border border-amber-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">姓名 <span className="text-red-500">*</span></label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">联系电话 <span className="text-red-500">*</span></label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-4 py-2 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500`}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">电子邮箱</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">备注信息</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              ></textarea>
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-amber-900 text-white py-3 px-4 rounded-md hover:bg-amber-800 transition-colors font-medium text-lg"
              >
                提交报名
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}