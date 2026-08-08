import React from "react";
import { motion } from "framer-motion";

const outro = {
  driveLink:
    "https://drive.google.com/drive/folders/1I1EE4x5ftjMPocWp4KmRgyIXGOPexIoh?usp=sharing",
  paragraph:
    "Thankyou so much Pritika for being there for all the time, in my highs and lows, literlly feeling very blessed to have you in my life. Stay Happy and Stay Bleesed.🎂🤍",
};

export default function Outro() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 sm:px-8"
    >
      <motion.a
        href={outro.driveLink}
        target="_blank"
        rel="noopener noreferrer"
        animate={{
          scale: [1, 1.05, 1],
          boxShadow: [
            "0 0 20px rgba(255,255,255,0.15)",
            "0 0 45px rgba(255,255,255,0.35)",
            "0 0 20px rgba(255,255,255,0.15)",
          ],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex w-full max-w-xl items-center justify-center gap-3 rounded-3xl border border-white/20 bg-white/10 px-10 py-10 text-center backdrop-blur-md shadow-2xl"
      >
        <motion.span
          animate={{ rotate: [0, -8, 8, -8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-5xl sm:text-6xl"
        >
          🎁
        </motion.span>
        <span className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
          Click Hereeee
        </span>
      </motion.a>

      <p className="mt-8 max-w-2xl text-center text-lg sm:text-xl font-medium leading-relaxed text-white/85">
        {outro.paragraph}
      </p>
    </motion.section>
  );
}