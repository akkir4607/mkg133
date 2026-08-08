import React from "react";
import { motion } from "framer-motion";

import img1 from "../images/1.png";
import img2 from "../images/2.png";
import img3 from "../images/3.png";
import img4 from "../images/4.png";

const profiles = [
  {
    name: "Pritika",
    image: img1,
    color: "from-rose-500 to-pink-700",
  },
  {
    name: "Birthday Girl",
    image: img2,
    color: "from-amber-400 to-orange-600",
  },
  {
    name: "Bestie",
    image: img3,
    color: "from-sky-400 to-indigo-600",
  },
  {
    name: "Kids",
    image: img4,
    color: "from-emerald-400 to-teal-600",
  },
];

export default function Profiles({ onSelect, date }) {
  return (
    <motion.div
      className="flex min-h-screen flex-col items-center justify-center bg-[#141414] px-5 py-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.6 }}
    >
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs uppercase tracking-[0.5em] text-[#e50914]"
      >
        {date ? `Unlocked · ${date}` : "Welcome"}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-4 text-center text-4xl sm:text-6xl font-bold text-white"
      >
        Who's watching?
      </motion.h1>

      <div className="mt-14 grid grid-cols-2 gap-6 sm:gap-10 md:grid-cols-4">
        {profiles.map((p, i) => (
          <motion.button
            key={p.name}
            onClick={() => onSelect(p)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.25 + i * 0.12,
              type: "spring",
              stiffness: 120,
            }}
            whileHover={{ scale: 1.09 }}
            whileTap={{ scale: 0.95 }}
            className="group flex flex-col items-center gap-3"
          >
            <div
              className={`relative h-28 w-28 sm:h-36 sm:w-36 overflow-hidden rounded-xl bg-gradient-to-br ${p.color} ring-0 ring-white transition-all duration-300 group-hover:ring-4`}
            >
              <img
                src={p.image}
                alt={p.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <span className="text-sm sm:text-lg text-white/60 transition group-hover:text-white">
              {p.name}
            </span>
          </motion.button>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 text-sm text-white/40"
      >
        Psst… choose "Pritika" 💖
      </motion.p>
    </motion.div>
  );
}