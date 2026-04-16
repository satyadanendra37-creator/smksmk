import { useAuthStore } from '../store/authStore';

export default function DashboardPage() {
  const { profile } = useAuthStore();

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Selamat datang, {profile?.name}!
        </h1>
        <p className="mt-2 text-gray-600">
          Anda login sebagai <span className="font-semibold capitalize">{profile?.role}</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stats cards based on role */}
        {profile?.role === 'admin' && (
          <>
            <StatCard title="Total Siswa" value="1,240" />
            <StatCard title="Total Guru" value="45" />
            <StatCard title="Ujian Aktif" value="12" />
          </>
        )}
        
        {profile?.role === 'guru' && (
          <>
            <StatCard title="Ujian Dibuat" value="8" />
            <StatCard title="Bank Soal" value="150" />
            <StatCard title="Siswa Dinilai" value="320" />
          </>
        )}
        
        {profile?.role === 'siswa' && (
          <>
            <StatCard title="Ujian Selesai" value="15" />
            <StatCard title="Rata-rata Nilai" value="85.5" />
            <StatCard title="Ujian Mendatang" value="2" />
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-sm font-medium text-gray-500 truncate">{title}</h3>
      <p className="mt-2 text-3xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}
