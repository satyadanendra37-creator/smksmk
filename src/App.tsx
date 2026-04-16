import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';
import { useAuthStore } from './store/authStore';

// Components
import Layout from './components/Layout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ExamPage from './pages/ExamPage';
import ExamList from './pages/siswa/ExamList';
import StudentResults from './pages/siswa/StudentResults';
import CreateExam from './pages/guru/CreateExam';
import QuestionBank from './pages/guru/QuestionBank';
import ManageExams from './pages/guru/ManageExams';
import TeacherGradeSummary from './pages/guru/TeacherGradeSummary';

// Admin Pages
import UserManagement from './pages/admin/UserManagement';
import StudentData from './pages/admin/StudentData';
import TeacherData from './pages/admin/TeacherData';
import AllExams from './pages/admin/AllExams';
import StudentGradeList from './pages/admin/StudentGradeList';
import GradeSummary from './pages/admin/GradeSummary';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) => {
  const { user, profile, loading } = useAuthStore();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
        <p className="text-gray-600 font-medium">Memuat aplikasi...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && profile && !allowedRoles.includes(profile.role)) {
    return <Navigate to="/app" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  const { setUser, setProfile, setLoading } = useAuthStore();

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    }).catch(() => {
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (data) {
        setProfile(data);
      } else {
        // Mock profile for development if not found
        setProfile({ id: userId, name: 'User', role: 'admin' });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/app" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<DashboardPage />} />
          
          {/* Admin Routes */}
          <Route path="admin/users" element={<UserManagement />} />
          <Route path="admin/students" element={<StudentData />} />
          <Route path="admin/teachers" element={<TeacherData />} />
          <Route path="admin/exams" element={<AllExams />} />
          <Route path="admin/student-grades" element={<StudentGradeList />} />
          <Route path="admin/grades" element={<GradeSummary />} />
          
          {/* Guru Routes */}
          <Route path="guru/exams/create" element={<CreateExam />} />
          <Route path="guru/questions" element={<QuestionBank />} />
          <Route path="guru/exams" element={<ManageExams />} />
          <Route path="guru/grades" element={<TeacherGradeSummary />} />
          
          {/* Siswa Routes */}
          <Route path="siswa/exams" element={<ExamList />} />
          <Route path="siswa/results" element={<StudentResults />} />
        </Route>
        
        {/* Exam Execution Route (No Sidebar) */}
        <Route path="/app/exam/:id" element={
          <ProtectedRoute allowedRoles={['siswa']}>
            <ExamPage />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
