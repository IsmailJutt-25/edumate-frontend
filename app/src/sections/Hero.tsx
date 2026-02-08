import { Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-blue-500" />
          <span className="text-sm font-medium text-blue-600">AI Study Companion</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
          Turn any topic into
          <br />
          <span className="text-blue-500">notes, MCQs & flashcards</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-500 mb-4">
          Built for students. Powered by AI.
        </p>
        
        <p className="text-sm text-slate-400">
          No signup required. Generate study material in seconds.
        </p>
      </div>
    </section>
  );
}
