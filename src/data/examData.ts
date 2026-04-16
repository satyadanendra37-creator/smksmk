export interface Question {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
}

export interface ExamData {
  id: string;
  title: string;
  duration: number; // in minutes
  questions: Question[];
}

const generateMockQuestions = (prefix: string, count: number, start: number): Question[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-q${start + i}`,
    question: `Diatas adalah pertanyaan nomor ${start + i}. Berapakah hasil dari ${start + i} + ${start + i}?`,
    options: [
      { id: 'a', text: `${(start + i) * 2}` },
      { id: 'b', text: `${(start + i) * 2 + 1}` },
      { id: 'c', text: `${(start + i) * 2 - 1}` },
      { id: 'd', text: '0' },
    ],
    correctAnswer: 'a'
  }));
};

export const EXAMS: Record<string, ExamData> = {
  ips: {
    id: 'ips',
    title: 'Ujian IPS (Ilmu Pengetahuan Sosial)',
    duration: 60,
    questions: [
      {
        id: 'ips-q1',
        question: 'Benua manakah yang memiliki luas wilayah terbesar di dunia?',
        options: [{ id: 'a', text: 'Asia' }, { id: 'b', text: 'Afrika' }, { id: 'c', text: 'Amerika' }, { id: 'd', text: 'Eropa' }],
        correctAnswer: 'a'
      },
      {
        id: 'ips-q2',
        question: 'Negara manakah yang dijuluki Negeri Matahari Terbit?',
        options: [{ id: 'a', text: 'Tiongkok' }, { id: 'b', text: 'Korea Selatan' }, { id: 'c', text: 'Jepang' }, { id: 'd', text: 'Thailand' }],
        correctAnswer: 'c'
      },
      {
        id: 'ips-q3',
        question: 'Samudra terluas di dunia adalah Samudra...',
        options: [{ id: 'a', text: 'Hindia' }, { id: 'b', text: 'Atlantik' }, { id: 'c', text: 'Arktik' }, { id: 'd', text: 'Pasifik' }],
        correctAnswer: 'd'
      },
      {
        id: 'ips-q4',
        question: 'Gunung tertinggi di dunia adalah...',
        options: [{ id: 'a', text: 'Kilimanjaro' }, { id: 'b', text: 'Everest' }, { id: 'c', text: 'Semeru' }, { id: 'd', text: 'Fuji' }],
        correctAnswer: 'b'
      },
      {
        id: 'ips-q5',
        question: 'Mata uang negara Thailand adalah...',
        options: [{ id: 'a', text: 'Baht' }, { id: 'b', text: 'Ringgit' }, { id: 'c', text: 'Rupiah' }, { id: 'd', text: 'Peso' }],
        correctAnswer: 'a'
      },
      ...generateMockQuestions('ips', 25, 6)
    ]
  },
  ipa: {
    id: 'ipa',
    title: 'Ujian IPA (Ilmu Pengetahuan Alam)',
    duration: 60,
    questions: [
      {
        id: 'ipa-q1',
        question: 'Planet manakah yang dijuluki sebagai Planet Merah?',
        options: [{ id: 'a', text: 'Venus' }, { id: 'b', text: 'Mars' }, { id: 'c', text: 'Jupiter' }, { id: 'd', text: 'Merkurius' }],
        correctAnswer: 'b'
      },
      {
        id: 'ipa-q2',
        question: 'Zat hijau pada daun yang berfungsi dalam proses fotosintesis disebut...',
        options: [{ id: 'a', text: 'Klorofil' }, { id: 'b', text: 'Stomata' }, { id: 'c', text: 'Xilem' }, { id: 'd', text: 'Floem' }],
        correctAnswer: 'a'
      },
      {
        id: 'ipa-q3',
        question: 'Manusia bernapas menghirup oksigen dan mengeluarkan...',
        options: [{ id: 'a', text: 'Nitrogen' }, { id: 'b', text: 'Hidrogen' }, { id: 'c', text: 'Karbon dioksida' }, { id: 'd', text: 'Helium' }],
        correctAnswer: 'c'
      },
      {
        id: 'ipa-q4',
        question: 'Pusat tata surya kita adalah...',
        options: [{ id: 'a', text: 'Bumi' }, { id: 'b', text: 'Bulan' }, { id: 'c', text: 'Matahari' }, { id: 'd', text: 'Bintang' }],
        correctAnswer: 'c'
      },
      {
        id: 'ipa-q5',
        question: 'Simbol kimia untuk air adalah...',
        options: [{ id: 'a', text: 'CO2' }, { id: 'b', text: 'O2' }, { id: 'c', text: 'NaCl' }, { id: 'd', text: 'H2O' }],
        correctAnswer: 'd'
      },
      ...generateMockQuestions('ipa', 25, 6)
    ]
  }
};
