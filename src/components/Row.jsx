import React, { useRef } from "react";
import { motion } from "framer-motion";

const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const poster = (seed) => img(seed, 500, 750);

export default function Row({ title, items, onOpen, numbered }) {
  const ref = useRef(null);
  const scroll = (dir) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      className="group/row relative mb-10 sm:mb-14"
    >
      <h3 className="mb-3 px-4 sm:px-12 text-lg sm:text-2xl font-bold text-white/90 transition hover:text-white">
        {title}
      </h3>

      <button
        onClick={() => scroll(-1)}
        className="absolute left-0 top-1/2 z-20 hidden h-[60%] w-10 -translate-y-1/2 items-center justify-center bg-black/60 text-2xl text-white opacity-0 transition group-hover/row:opacity-100 hover:bg-black/85 sm:flex"
      >
        ‹
      </button>
      <button
        onClick={() => scroll(1)}
        className="absolute right-0 top-1/2 z-20 hidden h-[60%] w-10 -translate-y-1/2 items-center justify-center bg-black/60 text-2xl text-white opacity-0 transition group-hover/row:opacity-100 hover:bg-black/85 sm:flex"
      >
        ›
      </button>

      <div
        ref={ref}
        className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth px-4 pb-8 pt-2 sm:gap-4 sm:px-12"
      >
        {items.map((it, i) => (
          <motion.div
            key={it.id}
            onClick={() => onOpen(it)}
            whileHover={{ scale: 1.12, y: -12, zIndex: 30 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative shrink-0 cursor-pointer"
          >
            {numbered && (
              <span
                className="pointer-events-none absolute -left-3 bottom-2 z-10 text-[70px] font-black leading-none text-black"
                style={{ WebkitTextStroke: "2px #ffffff88" }}
              >
                {i + 1}
              </span>
            )}
            <div className="w-[140px] overflow-hidden rounded-lg bg-[#222] shadow-lg sm:w-[190px]">
              <div className="relative">
                <img
                  src={it.image || poster(it.seed)}
                  alt={it.title}
                  loading="lazy"
                  className="h-[210px] w-full object-cover sm:h-[280px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 transition duration-300 hover:opacity-100" />
              </div>
              <div className="px-2.5 py-2">
                <p className="truncate text-xs font-semibold text-white sm:text-sm">{it.title}</p>
                <p className="mt-0.5 text-[10px] text-green-500">98% Match</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}