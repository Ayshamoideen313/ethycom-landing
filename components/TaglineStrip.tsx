"use client";

import { Quote } from "lucide-react";

import { useEffect, useRef, useState } from "react";

export default function TaglineStrip() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-6 md:px-12 py-14 md:py-20 text-center bg-card border-b border-border-soft"
    >
      <div
        className={`transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <Quote
          className="w-6 h-6 md:w-7 md:h-7 mx-auto mb-3 text-sage/30"
          strokeWidth={1.5}
          fill="currentColor"
        />
        <div className="flex items-center justify-center gap-4 mb-2">
          <span className="hidden font-bold sm:block w-10 md:w-16 h-px bg-sage/40" />
          <p className="font-display text-sage text-xl font-bold md:text-3xl tracking-wide">Ethycom</p>
          <span className="hidden font-bold sm:block w-10 md:w-16 h-px bg-sage/40" />
        </div>
        <p className="font-display font-bold italic text-sage/90 text-xl md:text-3xl leading-snug mb-4">
          The Choice of Ethical Installment
        </p>
        <p className="font-malayalam font-bold text-hero-dark text-sm md:text-base">
          തവണകളായി (EMI) അടച്ച് ഗൃഹോപകരണങ്ങളും ഫർണിച്ചറുകളും സ്വന്തമാക്കാം
        </p>
      </div>
    </section>
  );
}

// export default function TaglineStrip() {
//   return (
//     <section className="px-6 md:px-12 py-8 md:py-10 text-center border-b border-border-soft">
//       <p className="text-sage font-medium text-sm md:text-base tracking-wide mb-1.5">
//         The Choice of Ethical Installment
//       </p>
//       <p className="font-malayalam text-foreground/60 text-xs md:text-sm">
//         തവണകളായി (EMI) അടച്ച് ഗൃഹോപകരണങ്ങളും ഫർണിച്ചറുകളും സ്വന്തമാക്കാം
//       </p>
//     </section>
//   );
// }
