import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InputSectionProps {
  onGenerate: (topic: string) => void;
  isLoading: boolean;
}

const EXAMPLE_TOPICS = [
  'HTML Basics',
  "Newton's Laws of Motion",
  'Photosynthesis',
];

export function InputSection({ onGenerate, isLoading }: InputSectionProps) {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerate(topic.trim());
    }
  };

  const handleExampleClick = (example: string) => {
    setTopic(example);
    onGenerate(example);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Input Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-slate-700 mb-2">
                What do you want to study?
              </label>
              <input
                id="topic"
                type="text"
                placeholder="e.g. HTML Basics, Newton's Laws, Cell Structure"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 disabled:opacity-50"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading || !topic.trim()}
              className="w-full h-12 text-base bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Generate Study Material
                </span>
              )}
            </Button>
          </form>

          {/* Example Topics */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-sm text-slate-500 mb-3">Try an example:</p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_TOPICS.map((example) => (
                <button
                  key={example}
                  onClick={() => handleExampleClick(example)}
                  disabled={isLoading}
                  className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-600 transition-colors duration-200 disabled:opacity-50"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading Message */}
        {isLoading && (
          <div className="mt-6 text-center animate-fadeIn">
            <p className="text-slate-500">
              EduMate AI is generating your study material...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
