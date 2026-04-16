import React, { useState, useEffect } from 'react';
import { Search, Trophy, User, GraduationCap, Clock, RefreshCw, Edit2, Trash2, X, CheckSquare } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

interface GradeRecord {
  id: string;
  exam_title: string;
  student_name: string;
  student_class: string;
  score: number;
  created_at: string;
}

const CLASSES = [
  'X TKJ', 'XI TKJ', 'XII TKJ',
  'X DKV', 'XI DKV', 'XII DKV',
  'X AK', 'XI AK', 'XII AK',
  'X MPLB', 'XI MPLB', 'XII MPLB'
];

export default function StudentGradeList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [grades, setGrades] = useState<GradeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingGrade, setEditingGrade] = useState<GradeRecord | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [gradeToDelete, setGradeToDelete] = useState<GradeRecord | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const fetchGrades = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('grades')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setGrades(data || []);
    } catch (err) {
      console.error('Error fetching grades:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrades();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('grades-realtime-admin')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'grades' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setGrades(prev => [payload.new as GradeRecord, ...prev]);
        } else if (payload.eventType === 'UPDATE') {
          setGrades(prev => prev.map(g => g.id === payload.new.id ? payload.new as GradeRecord : g));
        } else if (payload.eventType === 'DELETE') {
          setGrades(prev => prev.filter(g => g.id === payload.old.id));
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGrade) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('grades')
        .update({
          student_name: editingGrade.student_name,
          student_class: editingGrade.student_class,
          score: editingGrade.score
        })
        .eq('id', editingGrade.id);

      if (error) throw error;
      
      setIsEditModalOpen(false);
      setEditingGrade(null);
      // Real-time listener will handle local state update
    } catch (err) {
      console.error('Error updating grade:', err);
      alert('Gagal memperbarui data');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!gradeToDelete) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('grades')
        .delete()
        .eq('id', gradeToDelete.id);

      if (error) throw error;
      
      setIsDeleteModalOpen(false);
      setGradeToDelete(null);
      // Real-time listener will handle local state update
    } catch (err) {
      console.error('Error deleting grade:', err);
      alert('Gagal menghapus data');
    } finally {
      setIsSaving(false);
    }
  };

  const filteredGrades = grades.filter(grade => 
    grade.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.exam_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.student_class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight uppercase">Nilai Siswa</h1>
          <p className="text-gray-500 text-sm font-medium">Data real-time hasil ujian siswa SMK Prima Unggul</p>
        </div>
        <button 
          onClick={fetchGrades}
          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
          title="Refresh data"
        >
          <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
          <div className="relative rounded-xl shadow-sm max-w-md">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="focus:ring-2 focus:ring-red-500 focus:border-red-500 block w-full pl-11 sm:text-sm border-gray-200 rounded-xl py-3 px-4 transition-all"
              placeholder="Cari siswa, ujian, atau kelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead>
              <tr className="bg-white">
                <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Judul Ujian</th>
                <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Nama Siswa</th>
                <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Kelas</th>
                <th className="px-6 py-4 text-center text-xs font-black text-gray-400 uppercase tracking-widest">Nilai</th>
                <th className="px-6 py-4 text-center text-xs font-black text-gray-400 uppercase tracking-widest">Waktu Selesai</th>
                <th className="px-6 py-4 text-right text-xs font-black text-gray-400 uppercase tracking-widest">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-50">
              {loading && grades.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-600 mb-4"></div>
                      <p className="text-gray-500 font-medium">Memuat data nilai...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredGrades.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <Trophy className="h-12 w-12 text-gray-200 mb-4" />
                      <p className="text-gray-400 font-bold">Belum ada data nilai</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredGrades.map((grade) => (
                  <tr key={grade.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                       <div className="flex items-center">
                         <div className="h-8 w-8 rounded-lg bg-red-50 flex items-center justify-center mr-3">
                           <Trophy className="h-4 w-4 text-red-600" />
                         </div>
                         <span className="text-sm font-bold text-gray-900">{grade.exam_title}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-700">{grade.student_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <GraduationCap className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-600">{grade.student_class}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-4 py-1.5 rounded-xl text-lg font-black ${
                        grade.score >= 75 ? 'bg-green-100 text-green-700' : 
                        grade.score >= 60 ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-red-100 text-red-700'
                      }`}>
                        {grade.score}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center text-xs text-gray-400 font-bold uppercase tracking-tighter">
                        <Clock className="h-3 w-3 mr-1" />
                        {new Date(grade.created_at).toLocaleString('id-ID', {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: '2-digit',
                          month: 'short'
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => {
                            setEditingGrade({ ...grade });
                            setIsEditModalOpen(true);
                          }}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Edit Nilai"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {
                            setGradeToDelete(grade);
                            setIsDeleteModalOpen(true);
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus Data"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && editingGrade && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100 animate-in fade-in zoom-in duration-200">
            <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">Edit Nilai Siswa</h2>
                <p className="text-gray-500 text-sm font-medium">{editingGrade.exam_title}</p>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-xl transition-all shadow-sm"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleUpdate} className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Nama Siswa</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      required
                      value={editingGrade.student_name}
                      onChange={(e) => setEditingGrade({ ...editingGrade, student_name: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-50 rounded-2xl focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100 transition-all outline-none font-bold"
                      placeholder="Nama Siswa"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Kelas</label>
                    <div className="relative">
                      <GraduationCap className="absolute left-4 top-3.5 text-gray-400 h-5 w-5" />
                      <select
                        required
                        value={editingGrade.student_class}
                        onChange={(e) => setEditingGrade({ ...editingGrade, student_class: e.target.value })}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-50 rounded-2xl focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100 transition-all outline-none font-bold appearance-none"
                      >
                        {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Skor/Nilai</label>
                    <div className="relative">
                      <CheckSquare className="absolute left-4 top-3.5 text-gray-400 h-5 w-5" />
                      <input
                        type="number"
                        min="0"
                        max="100"
                        required
                        value={editingGrade.score}
                        onChange={(e) => setEditingGrade({ ...editingGrade, score: parseInt(e.target.value) || 0 })}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-50 rounded-2xl focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100 transition-all outline-none font-bold"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-4 px-6 border-2 border-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-50 transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 py-4 px-6 bg-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-200 hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
                >
                  {isSaving ? (
                    <RefreshCw className="h-5 w-5 animate-spin" />
                  ) : (
                    <>Simpan Perubahan</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && gradeToDelete && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border border-gray-100 text-center p-8 animate-in fade-in zoom-in duration-200">
            <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash2 className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">Hapus Data?</h3>
            <p className="text-gray-500 font-medium mb-8">
              Data nilai <span className="font-bold text-gray-900">{gradeToDelete.student_name}</span> akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={handleDelete}
                disabled={isSaving}
                className="w-full py-4 bg-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-200 hover:bg-red-700 disabled:opacity-50 transition-all"
              >
                {isSaving ? 'Menghapus...' : 'Ya, Hapus Sekarang'}
              </button>
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="w-full py-4 text-gray-400 font-bold hover:text-gray-600 transition-all"
              >
                Batalkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

