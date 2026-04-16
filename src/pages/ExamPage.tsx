import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, AlertCircle } from 'lucide-react';

// Mock data for demonstration
const mockExam = {
  id: '1',
  title: 'Ujian Akhir Semester - Pemrograman Web',
  duration: 60, // minutes
  questions: [
    {
      id: 'q1',
      question: 'Apa kepanjangan dari HTML?',
      options: [
        { id: 'a', text: 'Hyper Text Markup Language' },
        { id: 'b', text: 'High Text Markup Language' },
        { id: 'c', text: 'Hyper Tabular Markup Language' },
        { id: 'd', text: 'None of the above' },
      ],
    },
    {
      id: 'q2',
      question: 'Tag HTML untuk membuat paragraf adalah?',
      options: [
        { id: 'a', text: '<p>' },
        { id: 'b', text: '<paragraph>' },
        { id: 'c', text: '<pg>' },
        { id: 'd', text: '<pr>' },
      ],
    },
    {
      id: 'q3',
      question: 'Properti CSS untuk mengubah warna teks adalah?',
      options: [
        { id: 'a', text: 'text-color' },
        { id: 'b', text: 'font-color' },
        { id: 'c', text: 'color' },
        { id: 'd', text: 'text-style' },
      ],
    }
  ]
};

export default function ExamPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(mockExam.duration * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call to submit answers
    setTimeout(() => {
      alert('Ujian berhasil diselesaikan!');
      navigate('/app/siswa/results');
    }, 1500);
  };

  const question = mockExam.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-lg font-semibold text-gray-900 truncate">
              {mockExam.title}
            </h1>
            <div className="flex items-center space-x-4">
              <div className={`flex items-center px-3 py-1 rounded-full ${
                timeLeft < 300 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
              }`}>
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('Apakah Anda yakin ingin menyelesaikan ujian?')) {
                    handleSubmit();
                  }
                }}
                disabled={isSubmitting}
                className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Menyimpan...' : 'Selesai Ujian'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        {/* Question Area */}
        <div className="flex-1">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">
                Soal {currentQuestion + 1} dari {mockExam.questions.length}
              </h2>
              {answers[question.id] && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Sudah dijawab
                </span>
              )}
            </div>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-gray-800">{question.question}</p>
            </div>

            <div className="space-y-3">
              {question.options.map((option) => (
                <label
                  key={option.id}
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                    answers[question.id] === option.id
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.id}
                    checked={answers[question.id] === option.id}
                    onChange={() => handleAnswer(question.id, option.id)}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300"
                  />
                  <span className="ml-3 text-gray-700">
                    <span className="font-medium mr-2">{option.id.toUpperCase()}.</span>
                    {option.text}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
                className="px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
              >
                Sebelumnya
              </button>
              <button
                onClick={() => setCurrentQuestion(prev => Math.min(mockExam.questions.length - 1, prev + 1))}
                disabled={currentQuestion === mockExam.questions.length - 1}
                className="px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gray-900 hover:bg-gray-800 disabled:opacity-50"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Sidebar */}
        <div className="w-64 hidden lg:block">
          <div className="bg-white shadow rounded-lg p-4 sticky top-24">
            <h3 className="text-sm font-medium text-gray-900 mb-4">Navigasi Soal</h3>
            <div className="grid grid-cols-5 gap-2">
              {mockExam.questions.map((q, idx) => {
                const isAnswered = !!answers[q.id];
                const isCurrent = currentQuestion === idx;
                
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(idx)}
                    className={`
                      w-10 h-10 flex items-center justify-center rounded-md text-sm font-medium transition-colors
                      ${isCurrent ? 'ring-2 ring-offset-2 ring-red-500' : ''}
                      ${isAnswered 
                        ? 'bg-green-500 text-white hover:bg-green-600' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                Sudah dijawab ({Object.keys(answers).length})
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <div className="w-3 h-3 rounded-full bg-gray-200 mr-2"></div>
                Belum dijawab ({mockExam.questions.length - Object.keys(answers).length})
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
