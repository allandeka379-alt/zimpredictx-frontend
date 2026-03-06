export default function Footer() {
  return (
    <footer className="border-t border-[#21262d] bg-[#0d1117] mt-12 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <a href="https://beulabet.com/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
            <img src="/beulabet-logo.png" alt="Beula Bet" className="h-5 w-auto" />
          </a>
          <span className="mx-1">·</span>
          <span>ZimPredictX &copy; {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <a href="https://beulabet.com/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">Beula Bet</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Support</a>
        </div>
      </div>
    </footer>
  );
}
