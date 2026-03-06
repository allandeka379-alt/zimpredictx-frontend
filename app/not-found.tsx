import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center text-white">
      <div className="text-center">
        <h1 className="text-6xl font-black mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>404</h1>
        <p className="text-gray-400 mb-6">Market not found</p>
        <Link href="/" className="px-6 py-2.5 bg-[#00d26a] text-black rounded-lg font-bold text-sm hover:brightness-110 transition-all">
          Back to Markets
        </Link>
      </div>
    </div>
  );
}
