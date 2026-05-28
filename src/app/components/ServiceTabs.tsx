import { useRef } from 'react';
import { motion } from 'motion/react';
import * as Tabs from '@radix-ui/react-tabs';
import { CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const tabsData = [
  {
    value: 'maids',
    title: 'Maids',
    heading: 'Professional Household Management',
    benefits: [
      'Daily cleaning and maintenance',
      'Cooking and meal preparation',
      'Laundry and ironing services',
      'Flexible scheduling options',
    ],
    image: 'https://images.unsplash.com/photo-1778276273944-40a8fdefbc5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmYW1pbHklMjBoYXBweSUyMGhvbWUlMjBtb3RoZXIlMjBjaGlsZHJlbnxlbnwxfHx8fDE3Nzk3OTI0MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    value: 'nannies',
    title: 'Nannies',
    heading: 'Expert Childcare Services',
    benefits: [
      'Experienced child development specialists',
      'Age-appropriate activities and learning',
      'Safe and nurturing environment',
      'Regular progress updates for parents',
    ],
    image: 'https://images.unsplash.com/photo-1627764940620-90393d0e8c34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBuYW5ueSUyMGNoaWxkY2FyZSUyMGNoaWxkcmVuJTIwcGxheWluZ3xlbnwxfHx8fDE3Nzk3OTI0MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    value: 'japa',
    title: 'Japa Maids',
    heading: 'Postpartum Care Specialists',
    benefits: [
      'Specialized newborn care training',
      'Support for new mothers',
      'Baby massage and bathing',
      'Lactation support and guidance',
    ],
    image: 'https://images.unsplash.com/photo-1778276539528-1d1846658dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxJbmRpYW4lMjBmYW1pbHklMjBoYXBweSUyMGhvbWUlMjBtb3RoZXIlMjBjaGlsZHJlbnxlbnwxfHx8fDE3Nzk3OTI0MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    value: 'security',
    title: 'Security Guards',
    heading: 'Professional Security Services',
    benefits: [
      'Trained security personnel',
      '24/7 monitoring available',
      'Emergency response protocols',
      'Regular patrol and inspection',
    ],
    image: 'https://images.unsplash.com/photo-1741877529861-258dce0150be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGd1YXJkJTIwcHJvZmVzc2lvbmFsJTIwSW5kaWF8ZW58MXx8fHwxNzc5NzkyNDI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function ServiceTabs() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="py-32 bg-gray-50 relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[0.3em] text-[#F78303] text-sm mb-4">Explore more</p>
          <h2 className="font-medium text-black mb-1" style={{ fontSize: 'clamp(1.5rem,4vw,4rem)', lineHeight: 1.1 }}>
            Service
          </h2>
          <h2 className="font-black uppercase" style={{ fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 1, letterSpacing: '-0.02em', background: 'linear-gradient(90deg,#F78303,#FFB500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            OPTIONS
          </h2>
        </motion.div>

        <Tabs.Root defaultValue="maids">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <Tabs.List className="flex flex-wrap justify-center gap-4 mb-12">
              {tabsData.map((tab) => (
                <Tabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className="px-8 py-4 rounded-full border-2 border-gray-200 data-[state=active]:border-[#F78303] data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#F78303] data-[state=active]:to-[#FFB500] data-[state=active]:text-white transition-all duration-300 hover:border-[#F78303] font-semibold"
                >
                  {tab.title}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </motion.div>

          {tabsData.map((tab) => (
            <Tabs.Content key={tab.value} value={tab.value}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div>
                  <h3 className="text-3xl font-bold mb-6">{tab.heading}</h3>
                  <div className="space-y-4 mb-8">
                    {tab.benefits.map((benefit, i) => (
                      <motion.div
                        key={benefit}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle className="text-[#F78303] flex-shrink-0 mt-1" size={22} />
                        <span className="text-lg text-gray-700">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                  <button className="bg-gradient-to-r from-[#F78303] to-[#FFB500] text-white px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold">
                    Book {tab.title} Now
                  </button>
                </div>

                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src={tab.image}
                    alt={tab.title}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
              </motion.div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
