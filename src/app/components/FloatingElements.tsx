import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = containerRef.current?.querySelectorAll('.floating-shape');

      elements?.forEach((element, index) => {
        gsap.to(element, {
          y: `${30 + index * 10}`,
          x: `${20 + index * 5}`,
          rotation: 360,
          duration: 10 + index * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.5,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="floating-shape absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#F78303]/10 to-[#FFB500]/10 blur-2xl" />
      <div className="floating-shape absolute top-40 right-20 w-48 h-48 rounded-full bg-gradient-to-br from-[#FFB500]/10 to-[#F78303]/10 blur-3xl" />
      <div className="floating-shape absolute bottom-40 left-1/4 w-40 h-40 rounded-full bg-gradient-to-br from-[#F78303]/5 to-[#FFB500]/5 blur-2xl" />
      <div className="floating-shape absolute bottom-20 right-1/3 w-56 h-56 rounded-full bg-gradient-to-br from-[#FFB500]/5 to-[#F78303]/5 blur-3xl" />
    </div>
  );
}
