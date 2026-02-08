import { Clock, Zap } from 'lucide-react';

export function ProblemSolution() {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Problem */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-5 h-5 text-slate-500" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">The Problem</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Students waste hours preparing study material—making notes, creating questions, and organizing content.
            </p>
          </div>

          {/* Solution */}
          <div className="bg-white border border-blue-200 bg-blue-50/50 rounded-xl p-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">The Solution</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              EduMate AI generates complete study kits instantly—notes, MCQs, and flashcards in one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
