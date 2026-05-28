import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const row1Items = [
  { text: 'MAIDS', accent: false },
  { text: '✦', accent: true },
  { text: 'NANNIES', accent: false },
  { text: '✦', accent: true },
  { text: 'JAPA MAIDS', accent: false },
  { text: '✦', accent: true },
  { text: 'SECURITY GUARDS', accent: false },
  { text: '✦', accent: true },
  { text: 'COOKING SERVICE', accent: false },
  { text: '✦', accent: true },
  { text: 'CARETAKING', accent: false },
  { text: '✦', accent: true },
];

const row2Items = [
  { text: '50,000+ FAMILIES', accent: true },
  { text: '◆', accent: false },
  { text: '100% VERIFIED', accent: false },
  { text: '◆', accent: true },
  { text: '4.8★ RATING', accent: true },
  { text: '◆', accent: false },
  { text: '24/7 SUPPORT', accent: false },
  { text: '◆', accent: true },
  { text: '500+ CITIES', accent: true },
  { text: '◆', accent: false },
  { text: 'TRUSTED SINCE 2018', accent: false },
  { text: '◆', accent: true },
];

const stats = [
  { value: '50K+', label: 'Happy Families', final: 50000 },
  { value: '100%', label: 'Verified Staff', final: 100 },
  { value: '4.8', label: 'Average Rating', final: 4.8 },
  { value: '500+', label: 'Cities Covered', final: 500 },
];

function MarqueeRow({ items, direction, duration }: { items: typeof row1Items; direction: 'left' | 'right'; duration: number }) {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const tween = direction === 'left'
      ? gsap.to(el, { x: '-50%', duration, ease: 'none', repeat: -1 })
      : gsap.fromTo(el, { x: '-50%' }, { x: '0%', duration, ease: 'none', repeat: -1 });

    return () => { tween.kill(); };
  }, [direction, duration]);

  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-4">
      <div ref={innerRef} className="flex items-center gap-8 w-max">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`whitespace-nowrap font-black text-4xl lg:text-5xl tracking-wider select-none ${
              item.accent ? 'text-[#F78303]' : 'text-white/80'
            }`}
          >
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TrustSignals() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stats count-up tied to scroll
      const statEls = sectionRef.current?.querySelectorAll('.trust-stat-value');
      statEls?.forEach((el) => {
        const raw = (el as HTMLElement).dataset.final || '0';
        const isFloat = raw.includes('.');
        const finalVal = parseFloat(raw);

        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: finalVal,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: isFloat ? 0.1 : 1 },
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
            onUpdate() {
              const v = parseFloat(gsap.getProperty(el, 'innerText') as string);
              if (raw.endsWith('K+')) {
                (el as HTMLElement).innerText = Math.round(v / 1000) + 'K+';
              } else if (raw.includes('%')) {
                (el as HTMLElement).innerText = Math.round(v) + '%';
              } else if (raw.includes('+') && !raw.includes('K')) {
                (el as HTMLElement).innerText = Math.round(v) + '+';
              } else if (isFloat) {
                (el as HTMLElement).innerText = v.toFixed(1);
              }
            },
          }
        );
      });

      // Stats row slides in
      gsap.from('.trust-stat-card', {
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#111111] overflow-hidden">
      {/* Top marquee rows */}
      {/* <div className="py-6 border-b border-white/10">
        <MarqueeRow items={row1Items} direction="left" duration={22} />
        <MarqueeRow items={row2Items} direction="right" duration={28} />
      </div> */}

      {/* Stats row */}
      <div ref={statsRef} className="max-w-[1680px] mx-auto px-6 lg:px-12 py-20">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-white/40 uppercase tracking-[0.3em] text-sm mb-12"
        >
          Trusted by families across India
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="trust-stat-card text-center group"
            >
              <div
                className="trust-stat-value text-[clamp(2.5rem,5vw,5rem)] font-black text-white leading-none mb-3 group-hover:text-[#F78303] transition-colors duration-300"
                data-final={stat.final.toString()}
              >
                {stat.value}
              </div>
              <div className="text-white/50 uppercase tracking-widest text-xs">
                {stat.label}
              </div>
              <div className="mt-4 h-[2px] w-12 bg-[#F78303] mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom marquee row */}
      <div className="py-6 border-t border-white/10">
        <MarqueeRow items={row1Items} direction="right" duration={50} />
      </div>
    </section>
  );
}
