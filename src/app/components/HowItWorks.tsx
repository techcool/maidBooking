import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, CheckCircle, Smile } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Search,
    title: 'Choose Service',
    description: 'Select from our range of domestic help services that best suit your needs.',
    cardTitle: 'Deep Cleaning',
    cardSubtitle: 'Confirmed for Tomorrow',
    time: '09:00 AM',
    duration: '4 Hours',
    type: 'Professional',
    name: 'Sunita M.',
  },
  {
    icon: Calendar,
    title: 'Select Schedule',
    description: 'Pick your preferred timing and frequency — daily, weekly, or as needed.',
    cardTitle: 'Weekly Maintenance',
    cardSubtitle: 'Every Monday & Thursday',
    time: '10:00 AM',
    duration: '3 Hours',
    type: 'Professional',
    name: 'Priya K.',
  },
  {
    icon: CheckCircle,
    title: 'Confirm Booking',
    description: 'Review your selection and confirm. We handle the rest with verified professionals.',
    cardTitle: 'Nanny Service',
    cardSubtitle: 'Confirmed for Tomorrow',
    time: '08:00 AM',
    duration: '8 Hours',
    type: 'Certified',
    name: 'Anjali P.',
  },
  {
    icon: Smile,
    title: 'Relax & Enjoy',
    description: 'Sit back and enjoy quality service from our trusted and trained staff.',
    cardTitle: 'Post-Natal Care',
    cardSubtitle: 'Starts Next Week',
    time: '07:00 AM',
    duration: '6 Hours',
    type: 'Specialized',
    name: 'Kavya S.',
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ghost text parallax (right direction, opposite to Services)
      if (ghostRef.current) {
        gsap.to(ghostRef.current, {
          x: '20%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      // Title scrub reveal
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 50 },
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

      // Vertical timeline animation
      if (timelineRef.current) {
        gsap.fromTo(
          timelineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 60%',
              end: 'bottom 40%',
              scrub: 1.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const variants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden bg-gray-100">
      {/* Ghost text parallaxing right */}
      <div
        ref={ghostRef}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap select-none pointer-events-none z-0"
        style={{ right: '-10%' }}
      >
        <span
          className="font-black uppercase"
          style={{ fontSize: 'clamp(6rem, 15vw, 18rem)', opacity: 0.06, color: '#000', letterSpacing: '-0.02em' }}
        >
          HOW IT WORKS &nbsp; HOW IT WORKS
        </span>
      </div>

      <div className="max-w-[1680px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Title + Timeline */}
          <div>
            {/* Left aligned, smaller title */}
            <div ref={titleRef} className="mb-16">
              <p className="uppercase tracking-[0.3em] text-[#F78303] text-sm mb-3">Simple process</p>
              <h2 className="font-large text-black mb-2 font-bold" style={{ fontSize: 'clamp(1.2rem, 3vw, 2.5rem)', lineHeight: 1.1 }}>
                How It Works
              </h2>
             
              <p className="text-gray-600 text-sm max-w-sm mt-4 leading-relaxed">
                Simple, fast, and hassle-free booking process
              </p>
            </div>

            {/* Timeline */}
            <div className="timeline-container relative">
              {/* Vertical timeline line */}
              <div className="absolute left-[18px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F78303] to-gray-400 origin-top" ref={timelineRef} style={{ scaleY: 0 }} />

              <div className="space-y-8">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative group transition-all duration-300"
                  >
                    {/* Step number badge */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-black text-white transition-all duration-300 absolute left-0 top-0 bg-gradient-to-r from-[#F78303] to-[#FFB500] shadow-lg">
                      {index + 1}
                    </div>

                    {/* Step content */}
                    <div className="flex-1 pl-20 pt-1">
                      <h3 className="text-xl font-bold text-black mb-2 group-hover:text-[#F78303] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gray-700 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Card Slider */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4 }}
                className="rounded-3xl p-10 shadow-lg border border-orange-100"
                style={{
                  background: 'linear-gradient(135deg, #FDE8D0 0%, #FFFFFF 100%)',
                }}
              >
                {/* Card Header */}
                <div className="mb-6 border-b border-gray-200 pb-3">
                  <h3 className="text-2xl font-black text-black mb-2">{steps[activeStep].cardTitle}</h3>
                  <p className="text-[#F78303] font-semibold">{steps[activeStep].cardSubtitle}</p>
                </div>

                {/* Card Body - Two columns */}
                <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-200">
                  {/* Time Info */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 flex items-center justify-center text-black">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                          <path d="M12 6v6l4 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                      <span className="text-blacktext-sm">{steps[activeStep].time}</span>
                    </div>
                  </div>

                  {/* Duration Info */}
                  <div>
                    <span className="text-gray-700 font-semibold">{steps[activeStep].duration}</span>
                  </div>

                  {/* Type Info */}
                  <div>
                    <span className="text-gray-500 text-sm">{steps[activeStep].type}</span>
                  </div>

                  {/* Professional Info */}
                  <div>
                    <span className="text-gray-900 font-semibold">{steps[activeStep].name}</span>
                  </div>
                </div>

                {/* Button */}
                <button className="w-full py-3 rounded-xl font-semibold text-[#F78303] border-2 border-[#F78303] hover:bg-[#F78303] hover:text-white transition-all duration-300">
                  Manage Booking
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
