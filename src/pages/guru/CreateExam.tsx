import { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';

export default function CreateExam() {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(60);
  const [questions, setQuestions] = useState([
    { id: 1, question: '', options: { a: '', b: '', c: '', d: '' }, correct: 'a' }
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: Date.now(), question: '', options: { a: '', b: '', c: '', d: '' }, correct: 'a' }
    ]);
  };

  const removeQuestion = (id: number) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const updateQuestion = (id: number, field: string, value: string) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        if (field.startsWith('option_')) {
          const optKey = field.split('_')[1];
          return { ...q, options: { ...q.options, [optKey]: value } };
        }
        return { ...q, [field]: value };
      }
      return q;
    }));
  };

  const handleSave = () => {
    alert('Ujian berhasil disimpan! (Simulasi)');
    // In real app, save to Supabase
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Buat Ujian Baru</h1>
        <button
          onClick={handleSave}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <Save className="mr-2 h-4 w-4" />
          Simpan Ujian
        </button>
      </div>

      <div className="bg-white shadow rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Judul Ujian</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
            placeholder="Contoh: Ujian Tengah Semester - Matematika"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Durasi (Menit)</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
          />
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-lg font-medium text-gray-900">Daftar Soal</h2>
        
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white shadow rounded-lg p-6 relative">
            <div className="absolute top-4 right-4">
              <button
                onClick={() => removeQuestion(q.id)}
                className="text-gray-400 hover:text-red-500"
                title="Hapus Soal"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
            
            <h3 className="text-md font-medium text-gray-900 mb-4">Soal {index + 1}</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Pertanyaan</label>
                <textarea
                  value={q.question}
                  onChange={(e) => updateQuestion(q.id, 'question', e.target.value)}
                  rows={3}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['a', 'b', 'c', 'd'].map((opt) => (
                  <div key={opt}>
                    <label className="block text-sm font-medium text-gray-700 uppercase">Opsi {opt}</label>
                    <input
                      type="text"
                      value={q.options[opt as keyof typeof q.options]}
                      onChange={(e) => updateQuestion(q.id, `option_${opt}`, e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                    />
                  </div>
                ))}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Jawaban Benar</label>
                <select
                  value={q.correct}
                  onChange={(e) => updateQuestion(q.id, 'correct', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm uppercase"
                >
                  <option value="a">A</option>
                  <option value="b">B</option>
                  <option value="c">C</option>
                  <option value="d">D</option>
                </select>
              </div>
            </div>
          </div>
        ))}
        
        <button
          onClick={addQuestion}
          className="w-full flex justify-center items-center py-3 px-4 border-2 border-dashed border-gray-300 rounded-md text-sm font-medium text-gray-600 hover:text-red-600 hover:border-red-500 hover:bg-red-50 transition-colors"
        >
          <Plus className="mr-2 h-5 w-5" />
          Tambah Soal
        </button>
      </div>
    </div>
  );
}
