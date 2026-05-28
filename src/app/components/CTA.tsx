import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        scale: 0.9,
        y: 50,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.cta-description', {
        scrollTrigger: {
          trigger: '.cta-description',
          start: 'top 85%',
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      });

      gsap.from('.cta-button', {
        scrollTrigger: {
          trigger: '.cta-buttons',
          start: 'top 85%',
        },
        opacity: 0,
        y: 20,
        stagger: 0.15,
        duration: 0.6,
        delay: 0.4,
        ease: 'back.out(1.5)',
      });

      gsap.from('.cta-contact-card', {
        scrollTrigger: {
          trigger: '.cta-contact-grid',
          start: 'top 85%',
        },
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.8,
        delay: 0.6,
        ease: 'power3.out',
      });

      const floatingElements = document.querySelectorAll('.floating-bg');
      floatingElements.forEach((el, index) => {
        gsap.to(el, {
          y: index % 2 === 0 ? 30 : -30,
          x: index % 2 === 0 ? 20 : -20,
          duration: 4 + index,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-32 bg-gradient-to-br from-[#F78303] to-[#FFB500] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="floating-bg absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="floating-bg absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1680px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <div ref={titleRef} className="mb-6">
              <p className="uppercase tracking-[0.3em] text-white/70 text-sm mb-4">Get started</p>
              <h2 className="font-medium text-white mb-1" style={{ fontSize: 'clamp(1.5rem,4vw,4rem)', lineHeight: 1.1 }}>
                Book Your
              </h2>
              <h2 className="font-black uppercase text-white" style={{ fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 1, letterSpacing: '-0.02em' }}>
                MAID TODAY
              </h2>
            </div>
            <p className="cta-description text-xl text-white/90 mb-12 leading-relaxed">
              Join thousands of happy families across India. Book your trusted domestic help today
              and experience the difference quality service makes.
            </p>

            <div className="cta-buttons flex flex-wrap justify-center gap-4 mb-16">
              <button className="cta-button group bg-white text-[#F78303] px-8 py-4 rounded-full hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-2 font-bold">
                Get Started Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="cta-button px-8 py-4 rounded-full border-2 border-white text-white hover:bg-white hover:text-[#F78303] transition-all duration-300 font-bold">
                Schedule a Call
              </button>
            </div>

            <div className="cta-contact-grid grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="cta-contact-card bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Phone className="text-white mb-4" size={32} />
                <div className="text-white font-bold text-xl mb-2">Call Us</div>
                <div className="text-white/90">+91 1800-XXX-XXXX</div>
              </div>

              <div className="cta-contact-card bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Mail className="text-white mb-4" size={32} />
                <div className="text-white font-bold text-xl mb-2">Email Us</div>
                <div className="text-white/90">support@maidbookings.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
