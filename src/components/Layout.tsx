import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  FileText, 
  LogOut, 
  GraduationCap,
  Settings
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Layout() {
  const { profile, signOut } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const getNavItems = () => {
    if (!profile) return [];
    
    if (profile.role === 'admin') {
      return [
        { name: 'Dashboard', path: '/app', icon: LayoutDashboard },
        { name: 'Manajemen User', path: '/app/admin/users', icon: Users },
        { name: 'Data Siswa', path: '/app/admin/students', icon: GraduationCap },
        { name: 'Data Guru', path: '/app/admin/teachers', icon: BookOpen },
        { name: 'Semua Ujian', path: '/app/admin/exams', icon: FileText },
        { name: 'Rekap Nilai', path: '/app/admin/grades', icon: FileText },
      ];
    }
    
    if (profile.role === 'guru') {
      return [
        { name: 'Dashboard', path: '/app', icon: LayoutDashboard },
        { name: 'Buat Ujian', path: '/app/guru/exams/create', icon: FileText },
        { name: 'Bank Soal', path: '/app/guru/questions', icon: BookOpen },
        { name: 'Kelola Ujian', path: '/app/guru/exams', icon: Settings },
        { name: 'Rekap Nilai', path: '/app/guru/grades', icon: Users },
      ];
    }
    
    if (profile.role === 'siswa') {
      return [
        { name: 'Dashboard', path: '/app', icon: LayoutDashboard },
        { name: 'Daftar Ujian', path: '/app/siswa/exams', icon: FileText },
        { name: 'Hasil Ujian', path: '/app/siswa/results', icon: BookOpen },
      ];
    }
    
    return [];
  };

  const navItems = getNavItems();

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-bold text-red-600">SMK Prima Unggul</span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || 
                (item.path !== '/app' && location.pathname.startsWith(item.path));
                
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm font-medium rounded-md group",
                    isActive 
                      ? "bg-red-50 text-red-600" 
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <item.icon 
                    className={cn(
                      "mr-3 flex-shrink-0 h-5 w-5",
                      isActive ? "text-red-600" : "text-gray-400 group-hover:text-gray-500"
                    )} 
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
        
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">
              {profile?.name?.charAt(0) || 'U'}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">{profile?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{profile?.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-6">
          <button
            onClick={handleSignOut}
            className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </button>
        </header>
        
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
