import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, BookOpen } from 'lucide-react';

interface Question {
  id: string;
  text: string;
  subject: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
}

const mockQuestions: Question[] = [
  { id: '1', text: 'Apa kepanjangan dari HTML?', subject: 'Pemrograman Web', difficulty: 'Mudah' },
  { id: '2', text: 'Jelaskan konsep Normalisasi pada Basis Data!', subject: 'Basis Data', difficulty: 'Sulit' },
  { id: '3', text: 'Bagaimana cara kerja protokol TCP/IP?', subject: 'Jaringan Komputer', difficulty: 'Sedang' },
];

export default function QuestionBank() {
  const [searchTerm, setSearchTerm] = useState('');
  const [questions] = useState<Question[]>(mockQuestions);

  const filteredQuestions = questions.filter(q => 
    q.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Bank Soal</h1>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700">
          <Plus className="mr-2 h-4 w-4" />
          Tambah Soal
        </button>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="relative rounded-md shadow-sm max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="focus:ring-red-500 focus:border-red-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
              placeholder="Cari soal atau mapel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredQuestions.map((q) => (
            <div key={q.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                      {q.subject}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium 
                      ${q.difficulty === 'Mudah' ? 'bg-green-100 text-green-800' : 
                        q.difficulty === 'Sedang' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'}`}>
                      {q.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-900 font-medium">{q.text}</p>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button className="p-2 text-gray-400 hover:text-indigo-600">
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
