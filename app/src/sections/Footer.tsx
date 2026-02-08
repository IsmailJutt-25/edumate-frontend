export function Footer() {
  return (
    <footer className="py-12 section-padding border-t border-slate-100">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="font-bold text-slate-900">EduMate AI</span>
        </div>
        <p className="text-sm text-slate-500 mb-2">
          Built for students. Powered by AI.
        </p>
        <p className="text-xs text-slate-400">
          User accounts can be added in future versions.
        </p>
      </div>
    </footer>
  );
}
