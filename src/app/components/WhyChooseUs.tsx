import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  Shield,
  Award,
  HeadphonesIcon,
  DollarSign,
  RefreshCw,
  Clock,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Shield,
    title: "Verified Profiles",
    description:
      "All our staff undergo thorough background checks and verification processes.",
    color: "from-blue-500 to-blue-600",
    iconColor: "text-blue-500",
  },
  {
    icon: Award,
    title: "Trained Professionals",
    description:
      "Our team receives regular training to ensure the highest quality of service.",
    color: "from-purple-500 to-purple-600",
    iconColor: "text-purple-500",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description:
      "Round-the-clock customer support to address any concerns or queries.",
    color: "from-green-500 to-green-600",
    iconColor: "text-green-500",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Transparent and competitive pricing with no hidden charges.",
    color: "from-[#F78303] to-[#FFB500]",
    iconColor: "text-[#F78303]",
  },
  {
    icon: RefreshCw,
    title: "Quick Replacement",
    description:
      "Hassle-free replacement policy if you're not satisfied with the service.",
    color: "from-pink-500 to-rose-600",
    iconColor: "text-pink-500",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Choose timings that work best for your family's routine.",
    color: "from-cyan-500 to-teal-600",
    iconColor: "text-cyan-500",
  },
];

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ghost text moves left with scrub
      if (ghostRef.current) {
        gsap.to(ghostRef.current, {
          x: "-25%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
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
            ease: "power2.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 85%",
              end: "top 55%",
              scrub: 1.2,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-us" className="py-32 pb-0 bg-white relative">
      {/* Ghost text */}
        <div
          ref={ghostRef}
          className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap select-none pointer-events-none z-0 overflow-hidden w-full"
          style={{ left: "-5%" }}
        >
          <span
            className="font-black uppercase text-[#F78303]"
            style={{
              fontSize: "clamp(6rem, 15vw, 18rem)",
              opacity: 0.035,
              letterSpacing: "-0.02em",
            }}
          >
            WHY CHOOSE US &nbsp; WHY CHOOSE US
          </span>
        </div>
     
      <div className="max-w-[1680px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 lg:min-h-screen ">
          {/* Left Column - Sticky Heading */}
          <div className="flex flex-col">
            <div className="sticky top-20 pb-8">
              <p className="uppercase tracking-[0.3em] text-[#F78303] text-sm mb-4">
                Our advantages
              </p>
              <h2
                className="font-medium text-black mb-1"
                style={{
                  fontSize: "clamp(1.5rem,3vw,3.5rem)",
                  lineHeight: 1.1,
                }}
              >
                Why Choose
              </h2>
              <h2
                className="font-black uppercase"
                style={{
                  fontSize: "clamp(2.5rem,5vw,6rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  background: "linear-gradient(90deg,#F78303,#FFB500)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                US
              </h2>
              <p className="text-gray-500 text-base max-w-sm mt-6 leading-relaxed">
                Committed to excellence in domestic help services across India
              </p>
            </div>
          </div>

          {/* Right Column - Vertical Cards */}
          <div className="space-y-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group mb-6 bg-gradient-to-br hover:bg-white bg-orange-50 rounded-3xl rounded-br-none p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer "
              >
                <div className="flex flex-col gap-4 items-start">
                  {/* Larger Icon - Bordered Circle */}
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    <div className="w-16 h-16 rounded-full border-2 border-gray-800 flex items-center justify-center">
                      <feature.icon
                        className="w-8 h-8 text-gray-800"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-black mb-2 group-hover:text-[#F78303] transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Underline animation */}
                    <div className="mt-4 h-[2px] w-0 group-hover:w-12 bg-gradient-to-r from-[#F78303] to-[#FFB500] transition-all duration-300 rounded-full" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
