import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../store';
import api from '../api/api';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login, logout } = useStore();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Получаем токены
      const tokenRes = await api.post('/token/', { username, password });

      // Временно сохраняем токены
      login({
        access: tokenRes.data.access,
        refresh: tokenRes.data.refresh,
        username,
        role: null,
      });

      // Получаем данные пользователя (включая role)
      const meRes = await api.get('/users/me/');

      // Финально обновляем store
      login({
        access: tokenRes.data.access,
        refresh: tokenRes.data.refresh,
        username,
        role: meRes.data.role,
        fullName: meRes.data.full_name || username,
      });

      navigate('/dashboard');
    } catch (err) {
      setError('Неверный логин или пароль');
      logout();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body">
          <h2 className="card-title text-3xl font-bold text-center mb-8 text-primary">
            Warehouse Login
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              placeholder="Username"
              className="input input-bordered w-full"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={loading}
            />
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                className="input input-bordered w-full pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                className="absolute right-3 top-3"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {error && <div className="alert alert-error">{error}</div>}
            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? <span className="loading loading-spinner"></span> : 'Войти'}
            </button>
          </form>
          <div className="text-center mt-6">
            <Link to="/register" className="link link-primary">Регистрация</Link>
          </div>
        </div>
      </div>
    </div>
  );
}