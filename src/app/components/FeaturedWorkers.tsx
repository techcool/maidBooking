import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Star, Calendar } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Figma worker photos
import imgW1 from '../../imports/HomeLandingPage-1/221fb4e0a58852a73ec53a829653c7c7973cd0b8.png';
import imgW2 from '../../imports/HomeLandingPage-1/e7ad3da463b3d62f650411e75c433096e5e2ab9c.png';
import imgW3 from '../../imports/HomeLandingPage-1/20327e861f2af1079c21cb2d0a371aabcb94f1b2.png';
import imgW4 from '../../imports/HomeLandingPage-1/9d307fb51162f38d639a91d37d47d58d521c99e4.png';
import imgW5 from '../../imports/HomeLandingPage-1/6ca11a2f831362f58212ce3a770cc3c532be26f2.png';
import imgW6 from '../../imports/HomeLandingPage-1/f420dbaf5a28d24ddc4e608ade99851349fbaf1f.png';
import imgW7 from '../../imports/HomeLandingPage-1/d0c719f673c68085817af5b8001cc8013ceaf77e.png';
import imgW8 from '../../imports/HomeLandingPage-1/c3bc9105fee713b7245a3f62f1055867322e833f.png';

gsap.registerPlugin(ScrollTrigger);

const workers = [
  { name: 'Sunita Rao',     role: 'Maid Service',    rating: 4.9, reviews: 127, badge: 'Top Rated',  image: imgW1, rot: -3 },
  { name: 'Meena Pillai',   role: 'Nanny',            rating: 4.8, reviews: 89,  badge: 'Trusted',    image: imgW2, rot: 2  },
  { name: 'Rekha Sharma',   role: 'Maid Service',    rating: 4.7, reviews: 64,  badge: 'Verified',   image: imgW3, rot: -2 },
  { name: 'Preethi Nair',   role: 'Security Guard',  rating: 5.0, reviews: 43,  badge: 'Top Rated',  image: imgW4, rot: 3  },
  { name: 'Kavitha Kumar',  role: 'Japa Maid',       rating: 4.9, reviews: 98,  badge: 'Expert',     image: imgW5, rot: -1 },
  { name: 'Divya Singh',    role: 'Nanny',            rating: 4.8, reviews: 72,  badge: 'Trusted',    image: imgW6, rot: 2.5 },
  { name: 'Saranya Devi',   role: 'Maid Service',    rating: 4.6, reviews: 55,  badge: 'Verified',   image: imgW7, rot: -2.5 },
  { name: 'Amitha Reddy',   role: 'Cook',             rating: 4.9, reviews: 81,  badge: 'Top Rated',  image: imgW8, rot: 1.5 },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={13}
          className={s <= Math.round(rating) ? 'fill-[#FFB500] text-[#FFB500]' : 'fill-gray-300 text-gray-300'}
        />
      ))}
      <span className="text-white text-xs ml-1 font-semibold">{rating.toFixed(1)}</span>
    </div>
  );
}

export function FeaturedWorkers() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rowRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - rowRef.current.offsetLeft;
    scrollLeft.current = rowRef.current.scrollLeft;
    rowRef.current.style.cursor = 'grabbing';
    rowRef.current.style.userSelect = 'none';
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current || !rowRef.current) return;
    e.preventDefault();
    const x = e.pageX - rowRef.current.offsetLeft;
    rowRef.current.scrollLeft = scrollLeft.current - (x - startX.current) * 1.8;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    if (rowRef.current) {
      rowRef.current.style.cursor = 'grab';
      rowRef.current.style.userSelect = '';
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title scrub reveal
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0,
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

      // Cards flow in from right to left — stagger from last card (rightmost) first
      const cards = rowRef.current?.querySelectorAll('.worker-card');
      if (cards && cards.length) {
        gsap.from(cards, {
          x: 280,
          opacity: 0,
          rotate: 0,
          duration: 0.75,
          stagger: {
            amount: 0.7,
            from: 'end', // rightmost card animates in first → wave flows right→left
          },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-white relative overflow-hidden">
      {/* Ghost text */}
      <div
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap select-none pointer-events-none z-0"
        style={{ left: '-5%' }}
      >
        <span
          className="font-black uppercase"
          style={{ fontSize: 'clamp(6rem,15vw,18rem)', opacity: 0.035, color: '#111', letterSpacing: '-0.02em' }}
        >
          FEATURED WORKERS &nbsp; FEATURED WORKERS
        </span>
      </div>

      <div className="max-w-[1680px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-20">
          <p className="uppercase tracking-[0.3em] text-[#F78303] text-sm mb-4">Meet the team</p>
          <h2 className="font-medium mb-2" style={{ fontSize: 'clamp(2rem,5vw,5rem)', lineHeight: 1.1 }}>
            The Ultimate
          </h2>
          <h2
            className="font-black uppercase text-black"
            style={{ fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 1, letterSpacing: '-0.02em' }}
          >
            WORKERS
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto mt-6 leading-relaxed">
            Handpicked, background-verified professionals ready to serve your home
          </p>
        </div>

        {/* Worker cards row */}
        <div
          ref={rowRef}
          className="flex gap-5 overflow-x-auto pb-8 px-4"
          style={{ scrollbarWidth: 'none', cursor: 'grab' }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          {workers.map((worker, i) => (
            <div
              key={worker.name}
              className="worker-card flex-none group relative cursor-pointer"
              style={{
                width: 'clamp(180px, 16vw, 240px)',
                height: 'clamp(280px, 26vw, 370px)',
                transform: `rotate(${worker.rot}deg)`,
                transformOrigin: 'bottom center',
                transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), z-index 0s, box-shadow 0.3s',
                zIndex: 1,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.08) translateY(-12px)';
                (e.currentTarget as HTMLDivElement).style.zIndex = '30';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = `rotate(${worker.rot}deg) scale(1) translateY(0)`;
                (e.currentTarget as HTMLDivElement).style.zIndex = '1';
              }}
            >
              {/* Card */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl">
                {/* Photo */}
                <img
                  src={worker.image}
                  alt={worker.name}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />

                {/* Badge top-left */}
                <div className="absolute top-3 left-3 z-20">
                  <span className="bg-[#F78303] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                    {worker.badge}
                  </span>
                </div>

                {/* Bottom overlay — always slightly visible, fully revealed on hover */}
                <div
                  className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 p-4"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
                    transition: 'opacity 0.3s',
                  }}
                >
                  {/* Name + role — always visible */}
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">{worker.name}</p>
                    <p className="text-white/70 text-xs">{worker.role}</p>
                  </div>

                  {/* Rating */}
                  <StarRating rating={worker.rating} />

                  {/* Book CTA — appears on hover via group-hover */}
                  <div
                    className="overflow-hidden transition-all duration-400 ease-out"
                    style={{ maxHeight: 0, opacity: 0, transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
                    ref={(el) => {
                      if (!el) return;
                      const card = el.closest('.worker-card') as HTMLElement;
                      card?.addEventListener('mouseenter', () => {
                        el.style.maxHeight = '60px';
                        el.style.opacity = '1';
                      });
                      card?.addEventListener('mouseleave', () => {
                        el.style.maxHeight = '0px';
                        el.style.opacity = '0';
                      });
                    }}
                  >
                    <button className="mt-1 w-full bg-gradient-to-r from-[#F78303] to-[#FFB500] text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-full flex items-center justify-center gap-1.5 hover:shadow-lg transition-shadow">
                      <Calendar size={12} />
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button className="border-2 border-[#F78303] text-[#F78303] px-10 py-4 rounded-full font-semibold hover:bg-[#F78303] hover:text-white transition-all duration-300 hover:shadow-lg">
            View All Workers
          </button>
        </motion.div>
      </div>
    </section>
  );
}
