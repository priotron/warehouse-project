import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../store';
import {
  LayoutDashboard,
  Package,
  Truck,
  Box,
  Tag,
  FileText,
  Settings,
  Users,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';

const menuConfig = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['director', 'agent'] },
  { label: 'Products', icon: Package, path: '/dashboard/products', roles: ['director', 'agent'] },
  { label: 'Operations', icon: Truck, path: '/dashboard/operations', roles: ['director', 'agent'] },
  { label: 'Suppliers', icon: Box, path: '/dashboard/suppliers', roles: ['director', 'agent'] },
  { label: 'Categories', icon: Tag, path: '/dashboard/categories', roles: ['director', 'agent'] },
  { label: 'Reports', icon: BarChart3, path: '/dashboard/reports', roles: ['director', 'agent'] },
  { label: 'Users Management', icon: Users, path: '/dashboard/users', roles: ['director'] },
  { label: 'Settings', icon: Settings, path: '/dashboard/settings', roles: ['director', 'agent'] },
];

export default function Sidebar() {
  const { user } = useStore();
  const location = useLocation();
  const userRole = user?.role || 'agent';
  const [collapsed, setCollapsed] = useState(false);

  const visibleItems = menuConfig.filter(item => item.roles.includes(userRole));

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <div className={`bg-base-100 h-full shadow-xl transition-all duration-300 flex flex-col ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Header */}
      <div className="p-4 border-b border-base-300 flex items-center justify-between">
        <h2 className={`font-bold text-primary transition-all overflow-hidden whitespace-nowrap ${collapsed ? 'w-0 opacity-0' : 'text-2xl'}`}>
          Warehouse
        </h2>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="btn btn-ghost btn-circle"
        >
          {collapsed ? <Menu size={24} /> : <X size={24} />}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {visibleItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={`flex items-center rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'bg-primary text-primary-content shadow-md'
                    : 'hover:bg-base-200 text-base-content'
                } ${collapsed ? 'justify-center py-4' : 'gap-4 px-4 py-3'}`}
              >
                <item.icon size={24} />
                <span className={`font-medium transition-all overflow-hidden whitespace-nowrap ${collapsed ? 'w-0 opacity-0' : ''}`}>
                  {item.label}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-base-300 text-center text-sm text-base-content/60">
        v1.0.0
      </div>
    </div>
  );
}