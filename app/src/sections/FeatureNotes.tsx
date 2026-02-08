import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  'Key concepts summarized',
  'Organized by topic',
  'Student-friendly language',
];

export function FeatureNotes() {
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
      id="features"
      className="relative w-full py-16 lg:py-24 overflow-hidden"
    >
      <div
        ref={cardRef}
        className="card-coral max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 lg:gap-12"
      >
        {/* Left - Image */}
        <div className="flex-1 py-8 lg:py-12 flex items-center justify-center">
          <div className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden border-[3px] border-ink shadow-lg">
            <img
              src="/feature_notes.jpg"
              alt="Student writing notes"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-sunflower rounded-full px-3 py-1.5 border-[3px] border-ink flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-ink" />
              <span className="font-accent font-bold text-xs text-ink uppercase">Notes</span>
            </div>
          </div>
        </div>

        {/* Right - Content */}
        <div className="flex-1 py-8 lg:py-12 flex flex-col justify-center">
          <span className="badge-sunflower w-fit mb-5 text-xs">Smart Notes</span>
          
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-ink uppercase tracking-tight leading-tight mb-5">
            Clear Notes
            <br />
            In Seconds
          </h2>

          <p className="text-ink/80 text-base leading-relaxed mb-6 max-w-md">
            EduMate turns your topic into structured, easy-to-review bullet points—so you spend less time writing and more time learning.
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
      </div>
    </section>
  );
}
