import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    phone_number: '',
    role: 'agent', // по умолчанию agent
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/users/', formData);
      alert('Аккаунт успешно создан! Теперь войдите.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.detail || 'Ошибка регистрации. Проверьте поля.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body">
          <h2 className="card-title text-3xl font-bold text-center mb-8 text-primary">
            Регистрация
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              name="username"
              type="text"
              placeholder="Username"
              className="input input-bordered w-full"
              value={formData.username}
              onChange={handleChange}
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              className="input input-bordered w-full"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <input
              name="phone_number"
              type="text"
              placeholder="Phone number (например +77001234567)"
              className="input input-bordered w-full"
              value={formData.phone_number}
              onChange={handleChange}
              required
            />
            <select
              name="role"
              className="select select-bordered w-full"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="agent">Agent</option>
              <option value="director">Director</option>
            </select>

            {error && <div className="alert alert-error">{error}</div>}

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? <span className="loading loading-spinner"></span> : 'Зарегистрироваться'}
            </button>
          </form>

          <div className="text-center mt-6">
            <Link to="/login" className="link link-primary">
              Уже есть аккаунт? Войти
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}