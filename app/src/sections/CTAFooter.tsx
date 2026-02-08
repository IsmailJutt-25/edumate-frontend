import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface CTAFooterProps {
  onTryFree: () => void;
}

export function CTAFooter({ onTryFree }: CTAFooterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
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
      id="pricing"
      className="relative w-full py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Card */}
        <div ref={cardRef} className="card-coral p-8 lg:p-12 text-center">
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-ink uppercase tracking-tight leading-tight mb-4">
            Ready To Study Smarter?
          </h2>

          <p className="text-ink/80 text-base mb-8 max-w-md mx-auto">
            Generate your first study kit in seconds. No credit card needed.
          </p>

          <Button
            onClick={onTryFree}
            className="btn-sunflower text-base px-8 py-3"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Try EduMate Free
          </Button>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-8 h-8 bg-sunflower rounded-lg flex items-center justify-center border-2 border-ink">
              <Sparkles className="w-4 h-4 text-ink" />
            </div>
            <span className="font-display font-bold text-lg text-white">EduMate AI</span>
          </div>
          <p className="text-white/50 text-sm">
            © 2026 EduMate AI · Privacy · Terms · Support
          </p>
        </footer>
      </div>
    </section>
  );
}
