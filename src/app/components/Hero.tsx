import { motion, cubicBezier } from "motion/react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "@/imports/hero-image.jpg";

gsap.registerPlugin(ScrollTrigger);

// Create motion-wrapped Link component
const MotionLink = motion.create(Link);

// Animation helpers
const wordAnim = (delay: number) => ({
  initial: { opacity: 0, y: 60, skewY: 4 },
  animate: { opacity: 1, y: 0, skewY: 0 },
  transition: { duration: 0.7, delay, ease: cubicBezier(0.16, 1, 0.3, 1) },
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const velocityRef = useRef({ x: 0, y: 0 });
  const previousPosRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | null>(null);

 useEffect(() => {
  const parent = parentRef.current;
  const pill = pillRef.current;

  if (!parent || !pill) return;

  let isHovering = false;

  // -----------------------------
  // Physics state
  // -----------------------------
  const current = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  const velocity = { x: 0, y: 0 };

  let rafId: number;

  // Motion tuning
  const FOLLOW_SPEED = 0.12;
  const DAMPING = 0.82;

  // -----------------------------
  // Mouse Move
  // -----------------------------
  const handleMouseMove = (e: MouseEvent) => {
    const parentRect = parent.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();

    const cursorX = e.clientX - parentRect.left;
    const cursorY = e.clientY - parentRect.top;

    const pillWidth = pillRect.width;
    const pillHeight = pillRect.height;

    const minX = pillWidth / 2;
    const maxX = parentRect.width - pillWidth / 2;

    const minY = pillHeight / 2;
    const maxY = parentRect.height - pillHeight / 2;

    const constrainedX = Math.max(minX, Math.min(cursorX, maxX));
    const constrainedY = Math.max(minY, Math.min(cursorY, maxY));

    target.x = constrainedX - parentRect.width / 2;
    target.y = constrainedY - parentRect.height / 2;
  };

  // -----------------------------
  // Animate Blob
  // -----------------------------
  const animate = () => {
    // Smooth spring-like movement
    velocity.x += (target.x - current.x) * FOLLOW_SPEED;
    velocity.y += (target.y - current.y) * FOLLOW_SPEED;

    velocity.x *= DAMPING;
    velocity.y *= DAMPING;

    current.x += velocity.x;
    current.y += velocity.y;

    // -----------------------------
    // Liquid deformation
    // -----------------------------
    const speed = Math.sqrt(
      velocity.x * velocity.x + velocity.y * velocity.y
    );

    // Clamp intensity
    const intensity = Math.min(speed / 120, 1);

    // Direction-aware stretch
    const angle = Math.atan2(velocity.y, velocity.x);

    const stretchX = 1 + intensity * 0.18;
    const stretchY = 1 - intensity * 0.12;

    // Rotation follows velocity slightly
    const rotation = angle * (180 / Math.PI) * 0.08;

    // Soft breathing opacity
    const opacity = 0.92 + intensity * 0.08;

    gsap.set(pill, {
      x: current.x,
      y: current.y,
      scaleX: stretchX,
      scaleY: stretchY,
      rotate: rotation,
      opacity,
      transformOrigin: "center center",
      force3D: true,
    });

    rafId = requestAnimationFrame(animate);
  };

  // -----------------------------
  // Mouse Enter
  // -----------------------------
  const handleMouseEnter = () => {
    isHovering = true;
  };

  // -----------------------------
  // Mouse Leave
  // -----------------------------
  const handleMouseLeave = () => {
    isHovering = false;

    gsap.to(target, {
      x: 0,
      y: 0,
      duration: 1.2,
      ease: "elastic.out(1, 0.4)",
    });

    gsap.to(pill, {
      scaleX: 1,
      scaleY: 1,
      rotate: 0,
      opacity: 0.95,
      duration: 1,
      ease: "power3.out",
    });
  };

  // -----------------------------
  // Start animation loop
  // -----------------------------
  rafId = requestAnimationFrame(animate);

  parent.addEventListener("mousemove", handleMouseMove);
  parent.addEventListener("mouseenter", handleMouseEnter);
  parent.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    cancelAnimationFrame(rafId);

    parent.removeEventListener("mousemove", handleMouseMove);
    parent.removeEventListener("mouseenter", handleMouseEnter);
    parent.removeEventListener("mouseleave", handleMouseLeave);
  };
}, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100vh] flex items-center flex-col overflow-hidden pt-20 pb-20"
    >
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
        transition={{
          duration: 1.4,
          ease: cubicBezier(0.16, 1, 0.3, 1),
          delay: 0.1,
        }}
        className="absolute left-0 top-[22%] -translate-x-1/2 w-56 h-56 rounded-full bg-[#F78303] z-10"
      />

      {/* Orange circle — right */}
      <motion.div
        initial={{ x: 140, opacity: 0, scale: 0.6 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{
          duration: 1.4,
          ease: cubicBezier(0.16, 1, 0.3, 1),
          delay: 0.25,
        }}
        className="absolute right-0 bottom-[20%] translate-x-1/2 w-56 h-56 rounded-full bg-[#F78303] z-10"
      />

      {/* Content */}
      <div
        className="parent relative z-20 w-full max-w-[1680px] mx-auto px-6 lg:px-16 py-20"
        ref={parentRef}
      >
        <div
          id="pill"
          ref={pillRef}
          className="w-[18rem] h-[18rem] md:w-[22rem] md:h-[22rem] lg:w-[35rem] lg:h-[35rem] rounded-full bg-[#F78303] absolute left-1/2 top-1/2 z-5"
          style={{
           
            transform: "translate(-50%,-50%)",
            willChange: "transform, opacity",
            filter: "drop-shadow(0 20px 40px rgba(247, 131, 3, 0.15))",
            transition: "filter 0.3s ease-out",
          }}
        />
        <h1
          ref={h1Ref}
          className="overflow-hidden relative z-10 mix-blend-difference"
          style={{ lineHeight: 1, fontWeight: 700 }}
        >
          {/* ── Line 1: All the services ── */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-1 overflow-hidden">
            <motion.span
              className="text-[#F78303] inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0)}
            >
              All
            </motion.span>

            <motion.span
              className="text-[#F78303] inline-block"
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

          {/* ── Line 2: you need right ── */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-1 ">
            <motion.span
              className="text-[#F78303] inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.2)}
            >
              you need
            </motion.span>

            <motion.span
              className="text-[#F78303] inline-block "
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.25)}
            >
              right
            </motion.span>
          </div>

          {/* ── Line 3: at website ── */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 overflow-hidden">
            <motion.span
              className="text-[#F78303] inline-block"
              style={{
                fontSize: "clamp(2.8rem,8vw,8.5rem)",
                fontWeight: 600,
              }}
              {...wordAnim(0.3)}
            >
              at
            </motion.span>

            <motion.span
              className="text-[#F78303] inline-block"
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
      </div>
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
        className="bg-gradient-to-r from-[#F78303] to-[#FFB500] text-white rounded-full flex items-center justify-center font-black tracking-widest uppercase shadow-lg hover:shadow-xl transition-shadow mt-6 relative md:mt-20"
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
    </section>
  );
}
