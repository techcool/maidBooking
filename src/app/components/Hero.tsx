import { motion, cubicBezier } from "motion/react";
import { Link } from "react-router-dom";
import heroBg from "@/imports/hero-image.jpg";


// Create motion-wrapped Link component
const MotionLink = motion.create(Link);

// Animation helpers
const wordAnim = (delay: number) => ({
  initial: { opacity: 0, y: 60, skewY: 4 },
  animate: { opacity: 1, y: 0, skewY: 0 },
  transition: { duration: 0.7, delay, ease: cubicBezier(0.16, 1, 0.3, 1) },
});

export function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden pt-20">
      {/* Background image with white overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-white" style={{ opacity: 0.9 }} />
      </div>

      {/* Orange circle — left */}
      <motion.div
        initial={{ x: -140, opacity: 0, scale: 0.6 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: cubicBezier(0.16, 1, 0.3, 1), delay: 0.1 }}
        className="absolute left-0 top-[22%] -translate-x-1/2 w-56 h-56 rounded-full bg-[#F78303] z-10"
      />

      {/* Orange circle — right */}
      <motion.div
        initial={{ x: 140, opacity: 0, scale: 0.6 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: cubicBezier(0.16, 1, 0.3, 1), delay: 0.25 }}
        className="absolute right-0 bottom-[20%] translate-x-1/2 w-56 h-56 rounded-full bg-[#F78303] z-10"
      />

      {/* Content */}
      <div className="relative z-20 w-full max-w-[1680px] mx-auto px-6 lg:px-16 py-20 flex flex-col">
        <h1
          className="overflow-hidden"
          style={{ lineHeight: 1, fontWeight: 700 }}
        >
          {/* ── Line 1: All [collage] the services ── */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-1 overflow-hidden">
            <motion.span
              className="text-black inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0)}
            >
              All
            </motion.span>

            <motion.span
              className="text-black inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.1)}
            >
              the
            </motion.span>
            <motion.span
              className="text-[#F78303] inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.15)}
            >
              services
            </motion.span>
          </div>

          {/* ── Line 2: you need → right ── */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-1 ">
            <motion.span
              className="text-black inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.2)}
            >
              you need
            </motion.span>

            <motion.span
              className="text-black inline-block "
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.25)}
            >
              right
            </motion.span>
          </div>

          {/* ── Line 3: at [BOOK NOW] website ── */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 overflow-hidden">
            <motion.span
              className="text-black inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.3)}
            >
              at
            </motion.span>

            <motion.span
              className="text-black inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.35)}
            >
              website
            </motion.span>
          </div>
        </h1>
        <MotionLink
          to="/services"
          initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: cubicBezier(0.34, 1.56, 0.64, 1),
          }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-[#F78303] to-[#FFB500] text-white rounded-full flex items-center justify-center font-black tracking-widest uppercase shadow-lg hover:shadow-xl transition-shadow mt-6"
          style={{
            height: "clamp(2.8rem,7vw,7.2rem)",
            padding: "0 clamp(1.2rem,3vw,3rem)",
            fontSize: "clamp(0.65rem,1.3vw,1.35rem)",
            letterSpacing: "0.15em",
            display: "inline-flex",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          BOOK NOW
        </MotionLink>
      </div>
    </section>
  );
}
