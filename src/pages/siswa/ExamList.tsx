import { Link } from 'react-router-dom';
import { Clock, FileText, PlayCircle } from 'lucide-react';

const mockExams = [
  {
    id: '1',
    title: 'Ujian Akhir Semester - Pemrograman Web',
    subject: 'Pemrograman Web',
    duration: 60,
    questionsCount: 40,
    status: 'available', // available, completed, missed
    dueDate: '2026-04-20T10:00:00Z'
  },
  {
    id: '2',
    title: 'Kuis Harian - Basis Data',
    subject: 'Basis Data',
    duration: 30,
    questionsCount: 20,
    status: 'completed',
    score: 85,
    dueDate: '2026-04-15T10:00:00Z'
  }
];

export default function ExamList() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Daftar Ujian</h1>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {mockExams.map((exam) => (
            <li key={exam.id}>
              <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        exam.status === 'available' ? 'bg-red-100 text-red-600' : 
                        exam.status === 'completed' ? 'bg-green-100 text-green-600' : 
                        'bg-gray-100 text-gray-600'
                      }`}>
                        <FileText className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h2 className="text-lg font-medium text-gray-900">{exam.title}</h2>
                      <div className="flex items-center mt-1 text-sm text-gray-500">
                        <span className="truncate">{exam.subject}</span>
                        <span className="mx-2">&bull;</span>
                        <Clock className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                        <span>{exam.duration} Menit</span>
                        <span className="mx-2">&bull;</span>
                        <span>{exam.questionsCount} Soal</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {exam.status === 'available' ? (
                      <Link
                        to={`/app/exam/${exam.id}`}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Kerjakan
                      </Link>
                    ) : exam.status === 'completed' ? (
                      <div className="text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Selesai
                        </span>
                        <div className="mt-1 text-sm font-medium text-gray-900">
                          Nilai: {exam.score}
                        </div>
                      </div>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Terlewat
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
