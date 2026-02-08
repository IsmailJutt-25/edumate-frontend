import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Testimonial() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={cardRef}
          className="card-coral p-8 lg:p-10 flex flex-col lg:flex-row items-center gap-8"
        >
          {/* Quote */}
          <div className="flex-1">
            <div className="w-12 h-12 bg-sunflower rounded-xl flex items-center justify-center border-[3px] border-ink mb-5">
              <Quote className="w-6 h-6 text-ink" />
            </div>
            <blockquote className="font-display font-bold text-xl sm:text-2xl text-ink leading-snug mb-4">
              "I went from dreading revision to actually enjoying it. EduMate gives me exactly what I need—fast."
            </blockquote>
          </div>

          {/* Avatar */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-[3px] border-ink mb-3">
              <img
                src="/testimonial_avatar.jpg"
                alt="Ava Martinez"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-display font-bold text-lg text-ink">Ava Martinez</p>
            <p className="text-ink/60 text-sm">High school senior</p>
          </div>
        </div>
      </div>
    </section>
  );
}
