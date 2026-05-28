import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown, CirclePlus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './FAQ.css';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'How do you verify your domestic helpers?',
    answer: 'All our staff undergo comprehensive background checks including police verification, identity verification, reference checks, and skills assessment. We maintain detailed profiles and conduct regular reviews to ensure continued quality.',
  },
  {
    question: 'What if I\'m not satisfied with the service?',
    answer: 'We offer a hassle-free replacement policy. If you\'re not satisfied with the helper assigned to you, simply contact our support team and we\'ll arrange a replacement within 24-48 hours at no additional cost.',
  },
  {
    question: 'Can I choose the schedule for the services?',
    answer: 'Absolutely! We offer flexible scheduling options including daily, weekly, monthly, or custom schedules. You can choose timings that work best for your family\'s routine and make changes as needed.',
  },
  {
    question: 'What areas do you currently serve?',
    answer: 'We currently operate in major cities across India including Mumbai, Delhi, Bangalore, Pune, Hyderabad, Chennai, and Kolkata. We\'re constantly expanding to new cities. Check our website or contact support to see if we serve your area.',
  },
  {
    question: 'How quickly can I get a domestic helper?',
    answer: 'In most cases, we can arrange a suitable helper within 24-48 hours of your booking. For specialized services like Japa maids, we recommend booking at least a week in advance to ensure availability.',
  },
  {
    question: 'What are your pricing and payment terms?',
    answer: 'Our pricing varies based on the service type, frequency, and location. We offer transparent pricing with no hidden charges. Payment can be made monthly through various options including bank transfer, UPI, credit/debit cards. Contact us for a detailed quote.',
  },
];

export function FAQ() {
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
        y: 40,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.faq-item', {
        scrollTrigger: {
          trigger: '.faq-list',
          start: 'top 75%',
        },
        opacity: 0,
        x: -30,
        stagger: 0.2,
        duration: 0.6,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-white">
      <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
        <div ref={titleRef} className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-[#F78303] text-sm mb-4">Help center</p>
          <h2 className="font-medium text-black mb-1" style={{ fontSize: 'clamp(1.5rem,4vw,4rem)', lineHeight: 1.1 }}>
            Common
          </h2>
          <h2 className="font-black uppercase" style={{ fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 1, letterSpacing: '-0.02em', background: 'linear-gradient(90deg,#F78303,#FFB500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            QUESTIONS
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto mt-6 leading-relaxed">
            Got questions? We've got answers
          </p>
        </div>

        <div className="faq-list max-w-4xl mx-auto bg-orange-50 md:p-16 p-8 rounded-4xl rounded-br-none">
          <Accordion.Root type="single" collapsible>
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <Accordion.Item
                  value={`item-${index}`}
                  className=""
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left hover:bg-orange-50 transition-colors group bg-gradient-to-br from-gray-50 to-white rounded-3xl rounded-bl-none mb-4 overflow-hidden border border-gray-200 cursor-pointer">
                      <span className="font-bold text-lg pr-4">{faq.question}</span>
                    
                      <CirclePlus className="flex-shrink-0 text-[#F78303] transition-transform duration-500 group-data-[state=open]:rotate-45" size={32} />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="faq-content px-6 pb-6 text-gray-800 leading-relaxed mb-4 bg-orange-200 rounded-2xl rounded-br-none p-8 shadow-sm overflow-hidden">
                    {faq.answer}
                  </Accordion.Content>
                </Accordion.Item>
              </div>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
