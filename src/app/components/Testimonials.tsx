import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import imgQuote1 from '../../imports/HomeLandingPage/7fc4beb5080c834dabe270e60f5f92a27d9b6b27.png';
import img42 from '../../imports/HomeLandingPage/57ceee4aff9f49b2b0920b589840b93e4611a9d6.png';
import img32 from '../../imports/HomeLandingPage/b38a5b4c86370577fa7c0f71a4eddf79841c1de7.png';
import img28 from '../../imports/HomeLandingPage/5ba6ffdef7b7970ac45ac62850d984360235b2c5.png';
import img52 from '../../imports/HomeLandingPage/a30923a69276dd8749b363cdd4be886695908d8b.png';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'PRIYA SHARMA',
    role: 'Home Owner, Mumbai',
    rating: 5,
    text: 'MaidBooking has completely transformed how I manage my home. The nanny they provided is simply exceptional — professional, caring, and so wonderful with my children. I cannot imagine life without this service now.',
    photo: img42,
  },
  {
    name: 'RAJESH KUMAR',
    role: 'Business Owner, Delhi',
    rating: 5,
    text: 'I was impressed by the thoroughness of the background verification process. Our security guard is reliable, professional, and brings genuine peace of mind to our entire family. Highly recommended!',
    photo: img32,
  },
  {
    name: 'ANJALI DESAI',
    role: 'New Mother, Bangalore',
    rating: 5,
    text: 'The japa maid service during my postpartum period was absolutely invaluable. She was knowledgeable, caring, and made a really difficult time so much easier for me and my newborn. Truly grateful.',
    photo: img28,
  },
  {
    name: 'VIKRAM PATEL',
    role: 'IT Professional, Pune',
    rating: 5,
    text: 'Quick booking, transparent pricing, and a wonderful maid who is punctual and meticulous. The whole experience from booking to daily service has been seamless. Great value for the quality provided.',
    photo: img52,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  // Auto-cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((i) => (i + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  function goTo(index: number) {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  }

  function prev() {
    setDirection(-1);
    setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  function next() {
    setDirection(1);
    setActiveIndex((i) => (i + 1) % testimonials.length);
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          scrollTrigger: { trigger: titleRef.current, start: 'top 85%' },
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: 'power3.out',
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const variants = {
    enter: (d: number) => ({ x: d * 80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d * -80, opacity: 0 }),
  };

  return (
    <section ref={sectionRef} className="py-32 pb-0 bg-white overflow-hidden relative">
      <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-20">
          <p className="uppercase tracking-[0.3em] text-[#F78303] text-sm mb-4">Client stories</p>
          <h2 className="font-medium text-black mb-1" style={{ fontSize: 'clamp(1.5rem,4vw,4rem)', lineHeight: 1.1 }}>
            What They
          </h2>
          <h2 className="font-black uppercase" style={{ fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 1, letterSpacing: '-0.02em', background: 'linear-gradient(90deg,#F78303,#FFB500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            SAY
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto mt-6 leading-relaxed">Trusted by thousands of families across India</p>
        </div>

        {/* Main testimonial block with left sidebar */}
        <div className="relative max-w-6xl mx-auto flex gap-8 items-start">
          {/* Left sidebar - Reviewer photos vertical */}
          <div className="hidden md:flex flex-col gap-4 pt-8">
            {testimonials.map((t, i) => (
              <motion.button
                key={i}
                onClick={() => goTo(i)}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`transition-all cursor-pointer duration-300 ${
                  i === activeIndex ? 'scale-110 z-20' : 'scale-90 opacity-50 hover:opacity-80'
                }`}
                whileHover={{ scale: i === activeIndex ? 1.15 : 0.95 }}
              >
                <div
                  className={`w-28 h-28 rounded-full overflow-hidden ring-4 transition-all duration-300 ${
                    i === activeIndex ? 'ring-[#F78303]' : 'ring-transparent'
                  }`}
                >
                  <img src={t.photo} alt={t.name} className="w-full h-full object-cover" />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Main content area */}
          <div className="flex-1">
          {/* Decorative large quote mark in bg */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[200px] leading-none text-gray-50 font-serif select-none pointer-events-none z-0">
            "
          </div>

          {/* Quote icon */}
          <div className="flex justify-center mb-8 relative z-10">
            <img src={imgQuote1} alt="quote" className="w-12 opacity-80" />
          </div>

          {/* Testimonial card */}
          <div className="relative h-64 flex items-center justify-center z-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute w-full text-center px-8"
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="fill-[#FFB500] text-[#FFB500]" size={22} />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-xl lg:text-2xl text-gray-700 italic leading-relaxed max-w-3xl mx-auto">
                  "{testimonials[activeIndex].text}"
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Author section */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`author-${activeIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col items-center gap-4 mt-8 z-10 relative"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-[#F78303]/20">
                <img
                  src={testimonials[activeIndex].photo}
                  alt={testimonials[activeIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <p className="font-black tracking-widest text-gray-900">{testimonials[activeIndex].name}</p>
                <p className="text-sm text-[#F78303] uppercase tracking-widest mt-1">{testimonials[activeIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#F78303] hover:text-[#F78303] transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>

            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  index === activeIndex
                    ? 'w-8 h-3 bg-[#F78303]'
                    : 'w-3 h-3 bg-gray-200 hover:bg-gray-300'
                }`}
              />
            ))}

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#F78303] hover:text-[#F78303] transition-all duration-300 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
