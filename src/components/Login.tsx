import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Shield, Monitor, Smartphone } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    captcha: '',
    role: '',
    rememberPassword: false,
  });
  const [errors, setErrors] = useState({
    username: '',
    password: '',
    captcha: '',
    role: '',
  });

  // 模拟验证码图片（实际应从后端获取）
  const captchaImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="40"%3E%3Crect width="100" height="40" fill="%23f3f4f6"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="%233b82f6"%3E5K2P%3C/text%3E%3C/svg%3E';

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
    // 清除错误提示
    if (typeof value === 'string' && value.trim()) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {
      username: '',
      password: '',
      captcha: '',
      role: '',
    };
    let isValid = true;

    if (!formData.username.trim()) {
      newErrors.username = '请输入用户名';
      isValid = false;
    }

    if (!formData.password.trim()) {
      newErrors.password = '请输入密码';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = '密码长度不能少于6位';
      isValid = false;
    }

    if (!formData.captcha.trim()) {
      newErrors.captcha = '请输入验证码';
      isValid = false;
    }

    if (!formData.role) {
      newErrors.role = '请选择登录角色';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // 模拟登录逻辑，保存用户信息到localStorage
      localStorage.setItem('userRole', formData.role);
      localStorage.setItem('username', formData.username);
      // 跳转到工作台
      navigate('/workplace');
    }
  };

  const handleResetPassword = () => {
    alert('密码重置功能：实际环境中将跳转到安全验证流程');
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4" style={{ fontFamily: 'Microsoft YaHei, sans-serif' }}>
      <div className="w-full max-w-6xl bg-white rounded-lg shadow-lg overflow-hidden flex">
        {/* 左侧系统信息区 */}
        <div className="w-1/2 bg-[#1E40AF] text-white p-16 flex flex-col justify-center items-center">
          <div className="text-center space-y-8">
            <div className="flex justify-center mb-8">
              <Shield className="w-24 h-24" strokeWidth={1.5} />
            </div>
            <h1 className="text-3xl font-bold tracking-wide">
              AI全流程智慧侦查体系
            </h1>
            <div className="h-px w-32 bg-white/30 mx-auto"></div>
            <p className="text-xl tracking-widest">
              科技兴警·智慧侦防
            </p>
          </div>
        </div>

        {/* 右侧登录表单区 */}
        <div className="w-1/2 p-16">
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-[#1F2937] mb-8 text-center">
              系统登录
            </h2>

            <form onSubmit={handleLogin} className="space-y-5">
              {/* 用户名 */}
              <div>
                <label htmlFor="username" className="block text-sm font-bold text-[#1F2937] mb-2">
                  用户名
                </label>
                <input
                  type="text"
                  id="username"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-sm text-[#1F2937] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
                  placeholder="请输入用户名"
                />
                {errors.username && (
                  <p className="text-[#DC2626] text-xs mt-1">{errors.username}</p>
                )}
              </div>

              {/* 密码 */}
              <div>
                <label htmlFor="password" className="block text-sm font-bold text-[#1F2937] mb-2">
                  密码
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-sm text-[#1F2937] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors pr-10"
                    placeholder="请输入密码"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#3B82F6] transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[#DC2626] text-xs mt-1">{errors.password}</p>
                )}
              </div>

              {/* 验证码 */}
              <div>
                <label htmlFor="captcha" className="block text-sm font-bold text-[#1F2937] mb-2">
                  验证码
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    id="captcha"
                    value={formData.captcha}
                    onChange={(e) => handleInputChange('captcha', e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-sm text-[#1F2937] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
                    placeholder="请输入验证码"
                    maxLength={4}
                  />
                  <div 
                    className="w-24 h-10 border border-[#E5E7EB] rounded-sm cursor-pointer hover:opacity-80 transition-opacity overflow-hidden"
                    onClick={() => alert('验证码已刷新')}
                  >
                    <img src={captchaImage} alt="验证码" className="w-full h-full object-cover" />
                  </div>
                </div>
                {errors.captcha && (
                  <p className="text-[#DC2626] text-xs mt-1">{errors.captcha}</p>
                )}
              </div>

              {/* 角色选择 */}
              <div>
                <label htmlFor="role" className="block text-sm font-bold text-[#1F2937] mb-2">
                  登录角色
                </label>
                <select
                  id="role"
                  value={formData.role}
                  onChange={(e) => handleInputChange('role', e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-sm text-[#1F2937] text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-colors"
                >
                  <option value="">请选择登录角色</option>
                  <option value="police">基层民警</option>
                  <option value="commander">指挥决策人员</option>
                  <option value="analyst">研判人员</option>
                  <option value="admin">管理员</option>
                </select>
                {errors.role && (
                  <p className="text-[#DC2626] text-xs mt-1">{errors.role}</p>
                )}
              </div>

              {/* 记住密码 */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  checked={formData.rememberPassword}
                  onChange={(e) => handleInputChange('rememberPassword', e.target.checked)}
                  className="w-4 h-4 rounded border-[#E5E7EB] text-[#3B82F6] focus:ring-[#3B82F6]"
                />
                <label htmlFor="remember" className="ml-2 text-xs text-[#1F2937]">
                  记住密码（内网环境）
                </label>
              </div>

              {/* 登录按钮 */}
              <button
                type="submit"
                className="w-full bg-[#3B82F6] text-white py-3 rounded text-sm font-bold hover:bg-[#2563EB] active:bg-[#1D4ED8] transition-colors"
              >
                登录
              </button>

              {/* 密码重置链接 */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResetPassword}
                  className="text-sm text-[#3B82F6] hover:text-[#2563EB] underline transition-colors"
                >
                  忘记密码？
                </button>
              </div>
            </form>

            {/* 底部提示 */}
            <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
              {/* 快捷入口 */}
              <div className="mb-4 space-y-2">
                <button
                  type="button"
                  onClick={() => navigate('/command-screen')}
                  className="w-full px-4 py-2 bg-[#1E40AF] text-white text-sm rounded hover:bg-[#1E3A8A] transition-colors flex items-center justify-center gap-2"
                >
                  <Monitor size={16} />
                  进入指挥大屏
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/mobile')}
                  className="w-full px-4 py-2 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center justify-center gap-2"
                >
                  <Smartphone size={16} />
                  查看移动端
                </button>
              </div>
              
              <p className="text-xs text-center text-[#6B7280]">
                请使用公安内网专用账号登录
              </p>
              <p className="text-xs text-center text-[#6B7280] mt-1">
                系统支持IE11+、Chrome、Firefox等主流浏览器
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}