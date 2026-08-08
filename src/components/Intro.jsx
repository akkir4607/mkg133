import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Intro({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3600);
    return () => clearTimeout(t);
  }, [onDone]);

  const bars = [0, 1, 2, 3, 4];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
      exit={{ opacity: 0, scale: 1.15 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* red glow */}
      <motion.div
        className="absolute h-[70vh] w-[70vh] rounded-full bg-red-700/30 blur-[120px]"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.4, 1], opacity: [0, 0.9, 0.4] }}
        transition={{ duration: 3, ease: "easeOut" }}
      />

      <div className="relative flex h-[38vh] items-end gap-[3px] sm:gap-1">
        {bars.map((i) => (
          <motion.span
            key={i}
            className="block w-3 sm:w-5 rounded-sm bg-gradient-to-b from-[#e50914] to-[#7a0009]"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: ["0%", "100%", "100%", "0%"],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 3.2,
              times: [0, 0.25, 0.72, 1],
              delay: i * 0.09,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.h1
        className="absolute select-none text-center font-black tracking-[0.25em] text-[#e50914]"
        style={{ fontSize: "clamp(2rem,9vw,6rem)", textShadow: "0 0 40px rgba(229,9,20,.6)" }}
        initial={{ opacity: 0, scale: 2.4, letterSpacing: "1em" }}
        animate={{ opacity: [0, 1, 1, 0], scale: [2.4, 1, 1, 1.6], letterSpacing: "0.25em" }}
        transition={{ duration: 3.4, times: [0.2, 0.45, 0.8, 1] }}
      >
        PRITIKA
      </motion.h1>

      <motion.p
        className="absolute bottom-[22%] text-xs sm:text-sm uppercase tracking-[0.6em] text-white/70"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0, 1, 0], y: 0 }}
        transition={{ duration: 3.4, times: [0.4, 0.7, 1] }}
      >
        A Birthday Original
      </motion.p>

      <button
        onClick={onDone}
        className="absolute bottom-8 right-8 rounded border border-white/30 px-4 py-1.5 text-xs uppercase tracking-widest text-white/70 transition hover:bg-white hover:text-black"
      >
        Skip Intro
      </button>
    </motion.div>
  );
}
