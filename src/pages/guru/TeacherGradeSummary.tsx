import React, { useState } from 'react';
import { Search, Download, User } from 'lucide-react';

interface StudentGrade {
  id: string;
  name: string;
  class: string;
  examTitle: string;
  score: number;
}

const mockGrades: StudentGrade[] = [
  { id: '1', name: 'Ahmad Fauzi', class: 'XII TKJ 1', examTitle: 'Ujian Akhir Semester - Web', score: 95 },
  { id: '2', name: 'Siti Aminah', class: 'XII TKJ 1', examTitle: 'Ujian Akhir Semester - Web', score: 88 },
  { id: '3', name: 'Budi Santoso', class: 'XII TKJ 1', examTitle: 'Ujian Akhir Semester - Web', score: 75 },
];

export default function TeacherGradeSummary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [grades] = useState<StudentGrade[]>(mockGrades);

  const filteredGrades = grades.filter(grade => 
    grade.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Rekap Nilai Siswa</h1>
        <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50">
          <Download className="mr-2 h-4 w-4" />
          Export Excel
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
              placeholder="Cari nama atau kelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Siswa</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kelas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ujian</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nilai</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredGrades.map((grade) => (
                <tr key={grade.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-gray-400" />
                      <div className="text-sm font-medium text-gray-900">{grade.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {grade.class}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {grade.examTitle}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-bold ${grade.score >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                      {grade.score}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
