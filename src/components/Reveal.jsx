"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function StaggeredHoverText({ text }) {
  return (
    <span className="relative inline-flex overflow-hidden leading-none">
      <span className="inline-flex">
        {text.split("").map((char, i) => (
          <span
            key={`top-${i}`}
            style={{ transitionDelay: `${i * 20}ms` }}
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="inline-flex absolute inset-0">
        {text.split("").map((char, i) => (
          <span
            key={`bot-${i}`}
            style={{ transitionDelay: `${i * 20}ms` }}
            className="inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#B6A28A] origin-left z-50 pointer-events-none"
    />
  );
}

export function HeroReveal({
  children,
  className = "",
  initialDelay = 1.55,
  y = 22,
  direction = "up",
  duration = 0.75,
}) {
  const [afterSplash, setAfterSplash] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAfterSplash(true), 2200);
    return () => clearTimeout(t);
  }, []);

  const initialOffset =
    direction === "left"
      ? { x: -48, y: 0 }
      : direction === "right"
      ? { x: 48, y: 0 }
      : { x: 0, y };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.05 }}
      transition={{
        duration,
        delay: afterSplash ? 0.05 : initialDelay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
  direction = "up",
  duration = 0.75,
}) {
  const initialOffset =
    direction === "left"
      ? { x: -48, y: 0 }
      : direction === "right"
      ? { x: 48, y: 0 }
      : { x: 0, y };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.05 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealText({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ImageReveal({
  children,
  className = "",
  delay = 0,
  duration = 1.05,
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0.2 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: false, amount: 0.05 }}
        transition={{ duration: duration + 0.15, delay, ease: EDITORIAL_EASE }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  offset = 40,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className={`w-full h-[116%] -mt-[8%] object-cover will-change-transform ${imgClassName}`}
        loading="lazy"
      />
    </div>
  );
}

export function PerspectiveImage3D({
  src,
  alt,
  className = "",
  imgClassName = "",
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.97]);
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <div
      ref={ref}
      style={{ perspective: "1200px" }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        style={{ rotateX, scale, y, transformStyle: "preserve-3d" }}
        className="w-full h-full will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover ${imgClassName}`}
          loading="lazy"
        />
      </motion.div>
    </div>
  );
}

export function HairlineDivider({ className = "" }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false, amount: 0.5 }}
      transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
      className={`h-[1px] bg-[#DED8CD] origin-left ${className}`}
    />
  );
}

export function MarqueeStrip() {
  const items = [
    "Atelier Haus",
    "Spaces That Feel Like Home",
    "Interior Architecture",
    "Bespoke Millwork",
    "Tactile Materiality",
  ];

  return (
    <div className="border-t border-b border-[#DED8CD] py-5 overflow-hidden bg-[#F5F1E9] select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 32, ease: "linear" }}
        className="flex whitespace-nowrap gap-12 w-max"
      >
        {[...items, ...items].map((text, i) => (
          <span
            key={i}
            className="text-[11px] uppercase tracking-[0.3em] text-[#77736B] flex items-center gap-12"
          >
            {text}
            <span className="w-1 h-1 rounded-full bg-[#B6A28A]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
