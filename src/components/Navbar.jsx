import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { LogOut, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const { user, logout, theme, toggleTheme } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="navbar bg-base-100 shadow-md px-6">
      <div className="flex-1">
        <a className="text-xl font-bold text-primary">Warehouse Admin</a>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="font-medium">Привет, {user?.fullName || user?.username}</p>
          <p className="text-sm text-base-content/60 capitalize">
            {user?.role === 'director' ? 'Директор' : 'Агент'}
          </p>
        </div>

        <button onClick={toggleTheme} className="btn btn-ghost btn-circle">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button onClick={handleLogout} className="btn btn-outline btn-error gap-2">
          <LogOut size={18} />
          Выйти
        </button>
      </div>
    </div>
  );
}