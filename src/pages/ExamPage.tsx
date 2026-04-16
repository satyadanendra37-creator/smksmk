import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, AlertCircle, CheckCircle2, User, GraduationCap, ChevronRight, Layout } from 'lucide-react';
import { EXAMS } from '../data/examData';
import { supabase } from '../lib/supabaseClient';

const CLASSES = [
  'X TKJ', 'XI TKJ', 'XII TKJ',
  'X DKV', 'XI DKV', 'XII DKV',
  'X AK', 'XI AK', 'XII AK',
  'X MPLB', 'XI MPLB', 'XII MPLB'
];

export default function ExamPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const exam = id ? EXAMS[id] : null;

  const [step, setStep] = useState<'setup' | 'process' | 'result'>('setup');
  const [studentInfo, setStudentInfo] = useState({ name: '', class: '' });
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!exam) {
      navigate('/app/siswa/exams');
      return;
    }
    
    if (step === 'process') {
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
    }
  }, [step, exam, navigate]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = async () => {
    if (!exam) return;
    setIsSubmitting(true);
    
    // Calculate Score
    let correctCount = 0;
    exam.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    
    const finalScore = Math.round((correctCount / exam.questions.length) * 100);
    setScore(finalScore);

    // Save to Supabase (or mock if not configured)
    try {
      const { error } = await supabase.from('grades').insert([
        {
          exam_id: id,
          exam_title: exam.title,
          student_name: studentInfo.name,
          student_class: studentInfo.class,
          score: finalScore,
          created_at: new Date().toISOString()
        }
      ]);
      if (error) throw error;
    } catch (err) {
      console.warn('Failed to save to database, continuing locally...', err);
    }

    setIsSubmitting(false);
    setStep('result');
  };

  if (!exam) return null;

  if (step === 'setup') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-gray-100">
          <div className="bg-red-600 p-8 text-white text-center">
            <h1 className="text-2xl font-bold mb-2">{exam.title}</h1>
            <p className="opacity-90">Silakan lengkapi data diri Anda sebelum memulai ujian.</p>
          </div>
          <div className="p-8 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    required
                    value={studentInfo.name}
                    onChange={(e) => setStudentInfo({ ...studentInfo, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 transition-all outline-none"
                    placeholder="Masukkan nama lengkap Anda"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Kelas</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                  <select
                    required
                    value={studentInfo.class}
                    onChange={(e) => setStudentInfo({ ...studentInfo, class: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 transition-all outline-none appearance-none"
                  >
                    <option value="">Pilih Kelas</option>
                    {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={() => studentInfo.name && studentInfo.class && setStep('process')}
              disabled={!studentInfo.name || !studentInfo.class}
              className="w-full py-4 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-colors shadow-lg shadow-red-200 disabled:opacity-50 disabled:shadow-none flex items-center justify-center space-x-2"
            >
              <span>Mulai Ujian</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'result') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-gray-100 text-center">
          <div className="bg-green-500 p-12 text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-extrabold mb-2">Selamat!</h1>
            <p className="text-green-50 opacity-90 text-lg">Anda telah menyelesaikan ujian {exam.title}</p>
          </div>
          <div className="p-12 space-y-8">
            <div className="space-y-2">
              <p className="text-gray-500 uppercase tracking-widest font-bold text-sm">Nilai Akhir Anda</p>
              <div className="text-7xl font-black text-gray-900">{score}</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-left border-t border-b border-gray-100 py-6">
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Nama Siswa</p>
                <p className="font-semibold text-gray-900">{studentInfo.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Kelas</p>
                <p className="font-semibold text-gray-900">{studentInfo.class}</p>
              </div>
            </div>

            <button
              onClick={() => navigate('/app/siswa/exams')}
              className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors"
            >
              Selesai Ujian
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = exam.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-lg font-bold text-gray-900 truncate max-w-[200px] md:max-w-md">
                {exam.title}
              </h1>
              <span className="hidden md:inline px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold ring-1 ring-red-100">
                {studentInfo.name} - {studentInfo.class}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`flex items-center px-4 py-2 rounded-xl ${
                timeLeft < 300 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-gray-100 text-gray-700'
              }`}>
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-mono font-bold text-sm">{formatTime(timeLeft)}</span>
              </div>
              <button
                onClick={() => {
                  if (confirm('Apakah Anda yakin ingin menyelesaikan ujian?')) {
                    handleSubmit();
                  }
                }}
                disabled={isSubmitting}
                className="px-6 py-2 bg-red-600 text-white text-sm font-bold rounded-xl hover:bg-red-700 disabled:opacity-50 transition-all"
              >
                {isSubmitting ? 'Menyimpan...' : 'Selesai'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        <div className="flex-1">
          <div className="bg-white shadow rounded-2xl p-8 border border-gray-100">
            <div className="mb-8 flex justify-between items-center">
              <div className="space-y-1">
                <h2 className="text-2xl font-black text-gray-900">
                  Pertanyaan {currentQuestion + 1}
                </h2>
                <p className="text-gray-500 font-medium">Progress: {Math.round(((currentQuestion + 1) / exam.questions.length) * 100)}%</p>
              </div>
              {answers[question.id] && (
                <div className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-lg text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" />
                  Terjawab
                </div>
              )}
            </div>
            
            <div className="mb-10 min-h-[100px]">
              <p className="text-xl text-gray-800 leading-relaxed font-medium">{question.question}</p>
            </div>

            <div className="space-y-4">
              {question.options.map((option) => (
                <label
                  key={option.id}
                  className={`flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                    answers[question.id] === option.id
                      ? 'border-red-600 bg-red-50 ring-4 ring-red-100'
                      : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.id}
                    checked={answers[question.id] === option.id}
                    onChange={() => handleAnswer(question.id, option.id)}
                    className="h-5 w-5 text-red-600 focus:ring-red-500 border-gray-300"
                  />
                  <span className="ml-4 text-lg">
                    <span className="font-black text-gray-400 mr-3">{option.id.toUpperCase()}.</span>
                    <span className={`${answers[question.id] === option.id ? 'font-bold text-gray-900' : 'text-gray-700'}`}>
                      {option.text}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-12 flex justify-between">
              <button
                onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
                className="px-8 py-3 border-2 border-gray-100 text-sm font-bold rounded-xl text-gray-600 hover:bg-gray-50 disabled:opacity-30 transition-all"
              >
                Sebelumnya
              </button>
              <button
                onClick={() => setCurrentQuestion(prev => Math.min(exam.questions.length - 1, prev + 1))}
                disabled={currentQuestion === exam.questions.length - 1}
                className="px-8 py-3 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-gray-800 disabled:opacity-30 transition-all"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>

        <div className="w-80 hidden lg:block">
          <div className="bg-white shadow rounded-2xl p-6 border border-gray-100 sticky top-24">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6">Navigasi Soal</h3>
            <div className="grid grid-cols-5 gap-3">
              {exam.questions.map((q, idx) => {
                const isAnswered = !!answers[q.id];
                const isCurrent = currentQuestion === idx;
                
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(idx)}
                    className={`
                      w-11 h-11 flex items-center justify-center rounded-xl text-sm font-bold transition-all
                      ${isCurrent ? 'scale-110 shadow-lg' : ''}
                      ${isCurrent ? 'ring-2 ring-red-600 bg-red-600 text-white' : 
                        isAnswered 
                        ? 'bg-green-500 text-white hover:bg-green-600' 
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }
                    `}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100 space-y-3">
              <div className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
                Terjawab: {Object.keys(answers).length} Soal
              </div>
              <div className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                <div className="w-3 h-3 rounded-full bg-gray-200 mr-3"></div>
                Tersisa: {exam.questions.length - Object.keys(answers).length} Soal
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

