import React from 'react';
import { FileText, CheckCircle, XCircle, Clock } from 'lucide-react';

interface Result {
  id: string;
  examTitle: string;
  date: string;
  score: number;
  correct: number;
  wrong: number;
  total: number;
}

const mockResults: Result[] = [
  { id: '1', examTitle: 'Ujian Akhir Semester - Web', date: '2024-04-20', score: 95, correct: 38, wrong: 2, total: 40 },
  { id: '2', examTitle: 'Kuis Basis Data', date: '2024-04-15', score: 85, correct: 17, wrong: 3, total: 20 },
];

export default function StudentResults() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Hasil Ujian Saya</h1>

      <div className="grid grid-cols-1 gap-6">
        {mockResults.map((result) => (
          <div key={result.id} className="bg-white shadow rounded-lg overflow-hidden border border-gray-100">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{result.examTitle}</h3>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <Clock className="h-4 w-4 mr-1" /> {result.date}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Skor Akhir</p>
                  <p className={`text-3xl font-black ${result.score >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                    {result.score}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-center mb-1">
                    <FileText className="h-5 w-5 text-blue-500" />
                  </div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Total Soal</p>
                  <p className="text-lg font-bold text-gray-900">{result.total}</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="flex justify-center mb-1">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Benar</p>
                  <p className="text-lg font-bold text-green-700">{result.correct}</p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="flex justify-center mb-1">
                    <XCircle className="h-5 w-5 text-red-500" />
                  </div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Salah</p>
                  <p className="text-lg font-bold text-red-700">{result.wrong}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
