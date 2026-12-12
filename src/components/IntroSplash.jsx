"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EDITORIAL_EASE } from "./Reveal";

export default function IntroSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: EDITORIAL_EASE } }}
          className="fixed inset-0 z-[100] bg-[#F5F1E9] flex flex-col items-center justify-center pointer-events-none"
        >
          <motion.div
            animate={{ opacity: [0.25, 1, 0.25, 1] }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="text-center space-y-2"
          >
            <p className="font-serif text-3xl sm:text-5xl tracking-[0.22em] uppercase text-[#292823]">
              Atelier Haus
            </p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#77736B]">
              Spaces That Feel Like Home
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
