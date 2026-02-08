import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HelpCircle, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  '5 questions per topic',
  'Answers with explanations',
  'Great for revision',
];

export function FeatureMCQs() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 lg:py-24 overflow-hidden"
    >
      <div
        ref={cardRef}
        className="card-coral max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 lg:gap-12"
      >
        {/* Left - Content */}
        <div className="flex-1 py-8 lg:py-12 flex flex-col justify-center order-2 lg:order-1">
          <span className="badge-sunflower w-fit mb-5 text-xs">Practice MCQs</span>
          
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-ink uppercase tracking-tight leading-tight mb-5">
            Test What
            <br />
            You Know
          </h2>

          <p className="text-ink/80 text-base leading-relaxed mb-6 max-w-md">
            Get instant multiple-choice questions with answers—perfect for quick self-tests before exams.
          </p>

          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-sunflower rounded-full flex items-center justify-center border-2 border-ink">
                  <Check className="w-3 h-3 text-ink" />
                </div>
                <span className="text-ink/80 font-medium text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right - Image */}
        <div className="flex-1 py-8 lg:py-12 flex items-center justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden border-[3px] border-ink shadow-lg">
            <img
              src="/feature_quiz.jpg"
              alt="Student taking quiz"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-sunflower rounded-full px-3 py-1.5 border-[3px] border-ink flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-ink" />
              <span className="font-accent font-bold text-xs text-ink uppercase">Quiz</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
