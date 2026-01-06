import AdminDashboard from './AdminDashboard';

export default function DirectorDashboard() {
  return (
    <div className="p-6">
      <div className="alert alert-info shadow-lg mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Вы вошли как <strong>Директор</strong> — расширенные права (управление пользователями, аналитика и т.д.) скоро здесь.</span>
      </div>
      <AdminDashboard />
    </div>
  );
}