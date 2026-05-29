import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Baby, Heart, ShieldCheck, Calendar } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import imgMaid from '../../imports/HomeLandingPage-1/221fb4e0a58852a73ec53a829653c7c7973cd0b8.png';
import imgNanny from '../../imports/HomeLandingPage-1/e7ad3da463b3d62f650411e75c433096e5e2ab9c.png';
import imgJapa from '../../imports/HomeLandingPage-1/6ca11a2f831362f58212ce3a770cc3c532be26f2.png';
import imgSecurity from '../../imports/HomeLandingPage-1/9d307fb51162f38d639a91d37d47d58d521c99e4.png';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Sparkles,
    title: 'Maids',
    subtitle: 'Household Excellence',
    badge: 'Most Popular',
    description: 'Professional cleaning and household management services tailored to your needs.',
    image: imgMaid,
    rot: -2,
  },
  {
    icon: Baby,
    title: 'Nannies',
    subtitle: 'Childcare Experts',
    badge: 'Trusted',
    description: 'Experienced childcare professionals to look after your little ones with love and care.',
    image: imgNanny,
    rot: 1.5,
  },
  {
    icon: Heart,
    title: 'Japa Maids',
    subtitle: 'Postpartum Care',
    badge: 'Specialist',
    description: 'Specialized care for new mothers and newborns during the crucial postpartum period.',
    image: imgJapa,
    rot: -1.5,
  },
  {
    icon: ShieldCheck,
    title: 'Security Guards',
    subtitle: '24/7 Protection',
    badge: 'Verified',
    description: 'Trained security personnel to keep your home and family safe around the clock.',
    image: imgSecurity,
    rot: 2,
  },
];

const gradientStyle = {
  background: 'linear-gradient(90deg, #F78303 0%, #FFB500 100%)',
  WebkitBackgroundClip: 'text' as const,
  WebkitTextFillColor: 'transparent' as const,
  backgroundClip: 'text' as const,
};

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const ghostTextRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (ghostTextRef.current) {
        gsap.to(ghostTextRef.current, {
          x: '-30%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 85%',
              end: 'top 55%',
              scrub: 1.2,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="py-32 pb-0 bg-white relative overflow-hidden">
      {/* Ghost text */}
      <div
        ref={ghostTextRef}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap select-none pointer-events-none z-0"
        style={{ left: '-5%' }}
      >
        <span
          className="font-black uppercase text-[#F78303]"
          style={{ fontSize: 'clamp(6rem, 15vw, 18rem)', opacity: 0.04, letterSpacing: '-0.02em' }}
        >
          SERVICES WE PROVIDE &nbsp; SERVICES WE PROVIDE
        </span>
      </div>

      <div className="max-w-[1680px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Heading */}
        <div ref={titleRef} className="text-center mb-20">
          <p className="uppercase tracking-[0.3em] text-[#F78303] text-sm mb-4">What we offer</p>
          <h2 className="font-medium text-black mb-1" style={{ fontSize: 'clamp(1.5rem,4vw,4rem)', lineHeight: 1.1 }}>
            The Essential
          </h2>
          <h2 className="font-black uppercase" style={{ fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 1, letterSpacing: '-0.02em', ...gradientStyle }}>
            SERVICES
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto mt-6 leading-relaxed">
            Comprehensive domestic help solutions for every household need
          </p>
        </div>

        {/* Portrait cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-end">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
              style={{
                height: 'clamp(360px, 32vw, 480px)',
                transform: `rotate(${service.rot}deg)`,
                transformOrigin: 'bottom center',
                transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                zIndex: 1,
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.05) translateY(-16px)';
                (e.currentTarget as HTMLDivElement).style.zIndex = '30';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = `rotate(${service.rot}deg) scale(1) translateY(0)`;
                (e.currentTarget as HTMLDivElement).style.zIndex = '1';
              }}
            >
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow duration-400">
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />

                {/* Badge */}
                <div className="absolute top-3 left-3 z-20">
                  <span className="bg-[#F78303] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                    <service.icon size={10} />
                    {service.badge}
                  </span>
                </div>

                {/* Overlay info */}
                <div
                  className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-5"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 65%, transparent 100%)' }}
                >
                  <p className="text-white/60 text-xs uppercase tracking-widest">{service.subtitle}</p>
                  <p className="text-white font-black text-lg leading-tight">{service.title}</p>
                  <p className="text-white/70 text-xs leading-relaxed line-clamp-2">{service.description}</p>

                  {/* Hover-reveal CTA */}
                  <div
                    style={{ maxHeight: 0, opacity: 0, overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
                    ref={(el) => {
                      if (!el) return;
                      const card = el.closest('.group') as HTMLElement;
                      if (!card) return;
                      card.addEventListener('mouseenter', () => { el.style.maxHeight = '60px'; el.style.opacity = '1'; });
                      card.addEventListener('mouseleave', () => { el.style.maxHeight = '0'; el.style.opacity = '0'; });
                    }}
                  >
                    <button className="mt-2 w-full bg-gradient-to-r from-[#F78303] to-[#FFB500] text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-full flex items-center justify-center gap-1.5">
                      <Calendar size={11} /> Book Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
