import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen flex bg-base-200">
      
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex w-64 bg-base-100 p-4 flex-col gap-4">
        <h2 className="text-xl font-bold text-primary">Dashboard</h2>
        <Link to="/" className="btn btn-ghost justify-start">Home</Link>
        <Link to="/admin" className="btn btn-ghost justify-start">Admin</Link>
        <Link to="/director" className="btn btn-ghost justify-start">Director</Link>
      </aside>

      {/* Main */}
      <main className="flex-1">
        
        {/* Topbar (mobile) */}
        <div className="md:hidden navbar bg-base-100">
          <div className="flex-1 font-bold text-primary">Dashboard</div>
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost">☰</label>
            <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box w-52 mt-3 p-2 shadow">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/admin">Admin</Link></li>
              <li><Link to="/director">Director</Link></li>
            </ul>
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  )
}
