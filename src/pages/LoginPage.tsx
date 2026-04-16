import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { useAuthStore } from '../store/authStore';
import { AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { setUser, setProfile } = useAuthStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Mode Demo jika Supabase belum dikonfigurasi
    if (!isSupabaseConfigured()) {
      console.log("Using Demo Mode (Supabase not configured)");
      setTimeout(() => {
        const mockUser = { id: 'demo-id', email: email } as any;
        const mockProfile = { 
          id: 'demo-id', 
          name: email.split('@')[0] || 'Admin Demo', 
          role: email.includes('guru') ? 'guru' : email.includes('siswa') ? 'siswa' : 'admin' 
        } as any;
        
        setUser(mockUser);
        setProfile(mockProfile);
        setLoading(false);
        navigate('/app');
      }, 1000);
      return;
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      if (authData.user) {
        const { data: profileData, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        setUser(authData.user);
        if (profileData) {
          setProfile(profileData);
        } else {
          setProfile({ id: authData.user.id, name: email.split('@')[0], role: 'admin' });
        }
        
        navigate('/app');
      }
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat login. Pastikan email dan password benar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <span className="text-4xl font-bold text-red-600">SMK</span>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Login Ujian Online
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          SMK Prima Unggul
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {!isSupabaseConfigured() && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-blue-400 mr-2" />
                <p className="text-xs text-blue-700">
                  <strong>Mode Demo Aktif:</strong> Supabase belum dikonfigurasi. Gunakan email apa saja untuk mencoba (contoh: admin@demo.com).
                </p>
              </div>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm flex items-start">
                <AlertCircle className="h-5 w-5 mr-2 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                  placeholder="admin@demo.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Memproses...
                  </span>
                ) : 'Masuk'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Info Akun Demo</span>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-2 bg-gray-50 rounded border border-gray-100">
                <p className="font-bold text-gray-700">Admin</p>
                <p className="text-gray-500">admin@demo.com</p>
              </div>
              <div className="p-2 bg-gray-50 rounded border border-gray-100">
                <p className="font-bold text-gray-700">Guru</p>
                <p className="text-gray-500">guru@demo.com</p>
              </div>
              <div className="p-2 bg-gray-50 rounded border border-gray-100">
                <p className="font-bold text-gray-700">Siswa</p>
                <p className="text-gray-500">siswa@demo.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

