import { useRef, useEffect, useState } from 'react';
import { Hero } from '@/sections/Hero';
import { ProblemSolution } from '@/sections/ProblemSolution';
import { InputSection } from '@/sections/InputSection';
import { Results } from '@/sections/Results';
import { Footer } from '@/sections/Footer';
import { useStudyGeneration } from '@/hooks/useStudyGeneration';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

import { Loader } from '@/components/Loader';
import { RecentTopics } from '@/components/RecentTopics';
import { FakeSignup } from '@/components/FakeSignup';

function App() {
  // ---------- AUTH (FAKE SIGNUP) ----------
  const [signedIn, setSignedIn] = useState(
    !!localStorage.getItem('student_name')
  );

  // ---------- AI STATE ----------
  const { generateStudyMaterial, isLoading, error, data, reset } =
    useStudyGeneration();

  // ---------- RECENT TOPICS ----------
  const [recentTopics, setRecentTopics] = useState<string[]>(
    JSON.parse(localStorage.getItem('recent_topics') || '[]')
  );

  const resultsRef = useRef<HTMLDivElement>(null);

  // ---------- GENERATE ----------
  const handleGenerate = async (topic: string) => {
    const updated = [topic, ...recentTopics.filter(t => t !== topic)].slice(0, 3);
    setRecentTopics(updated);
    localStorage.setItem('recent_topics', JSON.stringify(updated));

    await generateStudyMaterial(topic);
  };

  const handleReset = () => {
    reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ---------- AUTO SCROLL ----------
  useEffect(() => {
    if (data && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [data]);

  // ---------- ERROR ----------
  useEffect(() => {
    if (error) {
      toast.error('Something went wrong', {
        description: error,
      });
    }
  }, [error]);

  // ---------- SIGNUP SCREEN ----------
  if (!signedIn) {
    return <FakeSignup onDone={() => setSignedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="font-bold text-slate-900">EduMate AI</span>
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <main className="pt-16">
        <Hero />
        <ProblemSolution />

        <InputSection onGenerate={handleGenerate} isLoading={isLoading} />

        <RecentTopics
          topics={recentTopics}
          onSelect={handleGenerate}
        />

        {isLoading && <Loader />}

        {data && (
          <div ref={resultsRef}>
            <Results data={data} onReset={handleReset} />
          </div>
        )}

        <Footer />
      </main>

      {/* TOAST */}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            color: '#1e293b',
          },
        }}
      />
    </div>
  );
}

// Example React fetch
fetch("https://edumate-backend-production.up.railway.app")
  .then(res => res.json())
  .then(data => console.log(data));

export default App;
