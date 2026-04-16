import React, { useState } from 'react';
import { Search, Download, FileText, TrendingUp } from 'lucide-react';

interface Grade {
  id: string;
  studentName: string;
  nis: string;
  examTitle: string;
  score: number;
  date: string;
}

const mockGrades: Grade[] = [
  { id: '1', studentName: 'Ahmad Fauzi', nis: '2024001', examTitle: 'Ujian Akhir Semester - Web', score: 95, date: '2024-04-20' },
  { id: '2', studentName: 'Siti Aminah', nis: '2024002', examTitle: 'Ujian Akhir Semester - Web', score: 88, date: '2024-04-20' },
  { id: '3', studentName: 'Budi Santoso', nis: '2024003', examTitle: 'Kuis Basis Data', score: 75, date: '2024-04-15' },
  { id: '4', studentName: 'Dewi Lestari', nis: '2024004', examTitle: 'Kuis Basis Data', score: 92, date: '2024-04-15' },
];

export default function GradeSummary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [grades] = useState<Grade[]>(mockGrades);

  const filteredGrades = grades.filter(grade => 
    grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.nis.includes(searchTerm) ||
    grade.examTitle.toLowerCase().includes(searchTerm.toLowerCase())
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-600">
          <div className="flex items-center">
            <TrendingUp className="h-10 w-10 text-red-600 mr-4" />
            <div>
              <p className="text-sm text-gray-500">Rata-rata Sekolah</p>
              <p className="text-2xl font-bold">82.5</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-600">
          <div className="flex items-center">
            <FileText className="h-10 w-10 text-blue-600 mr-4" />
            <div>
              <p className="text-sm text-gray-500">Total Ujian Selesai</p>
              <p className="text-2xl font-bold">156</p>
            </div>
          </div>
        </div>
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
              placeholder="Cari nama, NIS, atau ujian..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Siswa</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ujian</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Skor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredGrades.map((grade) => (
                <tr key={grade.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{grade.studentName}</div>
                    <div className="text-xs text-gray-500">{grade.nis}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{grade.examTitle}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-sm leading-5 font-bold rounded-full 
                      ${grade.score >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                      {grade.score}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {grade.date}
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
