import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Edit3, Cpu, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '1',
    title: 'Type your topic',
    description: 'Enter any subject or concept you\'re learning.',
    icon: Edit3,
  },
  {
    number: '2',
    title: 'AI builds your kit',
    description: 'Notes, MCQs, and flashcards generated instantly.',
    icon: Cpu,
  },
  {
    number: '3',
    title: 'Review & ace it',
    description: 'Study, test yourself, and track what sticks.',
    icon: Trophy,
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const cards = cardsRef.current?.querySelectorAll('.step-card');
      if (cards) {
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              delay: index * 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative w-full py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2
          ref={titleRef}
          className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white text-center mb-12 uppercase tracking-tight"
        >
          Three steps to your study set
        </h2>

        {/* Steps Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {steps.map((step) => (
            <div
              key={step.number}
              className="step-card card-coral card-coral-hover p-6 flex flex-col items-center text-center relative"
            >
              {/* Number Badge */}
              <div className="absolute -top-3 left-6 w-8 h-8 bg-sunflower rounded-full flex items-center justify-center border-[3px] border-ink">
                <span className="font-display font-black text-sm text-ink">
                  {step.number}
                </span>
              </div>

              {/* Icon */}
              <div className="w-14 h-14 bg-violet/20 rounded-xl flex items-center justify-center mb-4 mt-3">
                <step.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-display font-bold text-lg text-ink mb-2">
                {step.title}
              </h3>
              <p className="text-ink/70 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
