import { Link } from 'react-router-dom';
import { Clock, FileText, PlayCircle } from 'lucide-react';

const availableExams = [
  {
    id: 'ips',
    title: 'Ujian IPS (Ilmu Pengetahuan Sosial)',
    subject: 'IPS',
    duration: 60,
    questionsCount: 30,
    status: 'available',
  },
  {
    id: 'ipa',
    title: 'Ujian IPA (Ilmu Pengetahuan Alam)',
    subject: 'IPA',
    duration: 60,
    questionsCount: 30,
    status: 'available',
  }
];

export default function ExamList() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Daftar Ujian</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {availableExams.map((exam) => (
          <div key={exam.id} className="bg-white shadow rounded-lg overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="h-12 w-12 rounded-lg bg-red-100 flex items-center justify-center text-red-600">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{exam.title}</h2>
                  <p className="text-sm text-gray-500">{exam.subject}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-gray-600 mb-6">
                <div className="flex items-center">
                   <Clock className="mr-1.5 h-4 w-4 text-gray-400" />
                   {exam.duration} Menit
                </div>
                <div className="flex items-center">
                   <FileText className="mr-1.5 h-4 w-4 text-gray-400" />
                   {exam.questionsCount} Soal
                </div>
              </div>

              <Link
                to={`/app/exam/${exam.id}`}
                className="w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                Pilih Ujian
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

