import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import bannerCake from "../images/5.jpg";
import bannerCakee from "../images/6.png";
import bannerCakeee from "../images/7.png";

const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const wide = (seed) => img(seed, 1600, 900);

const banners = [
  {
    id: "b1",
    title: "PRITIKA: THE ORIGIN STORY",
    image: bannerCakee,
    tag: "New Episode",
    match: "100% Match",
    year: "Today",
    desc: "Long ago, the ancient elders spoke of a rare prophecy that would come true on the 9th of August, 2005. They believed that on this day, a child named Pritika would be born with a heart filled with wisdom, kindness, and quiet strength. It was said that she would walk a path where every challenge would shape her into a guardian of hope and truth. As she grew, the blessings of the old legends would guide her through every storm, inspiring those around her with courage and compassion.",
  },
  {
    id: "b2",
    title: "FRIENDSHIP: UNCUT",
    image: bannerCakeee,
    tag: "Top 1 Today",
    match: "99% Match",
    year: "Forever",
    desc: "It's funny how we became friends. We never planned it, but somehow we ended up talking almost every day. You're one of those people who can make even the most ordinary moments feel special. No matter how busy life gets or how much we annoy each other, I know our friendship is real. I genuinely hope we stay friends for a long time because people like you are hard to find. Happy Birthday once again, Pritika! I hope this year brings you lots of happiness, success, and memories you'll always smile about. 🎉🤍",
  },
  {
    id: "b3",
    title: "HAPPY BIRTHDAY, BESTIE",
    image: bannerCake,
    tag: "Limited Series",
    match: "100% Match",
    year: "Special",
    desc: "Happy Birthday, Pritika! 🎉🥳 Wishing you a day filled with happiness, laughter, and everything that makes you smile. Thank you for being such a wonderful friend and for always bringing positive vibes wherever you go. I hope this new year of your life is full of success, good health, unforgettable memories, and countless reasons to be happy. Stay exactly the amazing person you are, keep chasing your dreams, and never stop believing in yourself. Have the best birthday ever—you truly deserve it! ❤️🎂🎁.",
  },
];

export default function Hero({ onOpen }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % banners.length), 6000);
    return () => clearInterval(t);
  }, []);
  const b = banners[i];

  return (
    <div className="relative h-[92vh] min-h-[520px] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.img
          key={b.id}
          src={b.image || wide(b.seed)}
          alt={b.title}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#141414] to-transparent" />

      <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center px-4 sm:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block rounded bg-[#e50914] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
              {b.tag}
            </span>
            <h1 className="mt-4 text-4xl font-black leading-tight text-white drop-shadow-xl sm:text-6xl">
              {b.title}
            </h1>
            <div className="mt-3 flex items-center gap-3 text-sm">
              <span className="font-semibold text-green-500">{b.match}</span>
              <span className="text-white/70">{b.year}</span>
              <span className="border border-white/40 px-1.5 text-xs text-white/70">HD</span>
            </div>
            <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-lg">{b.desc}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onOpen(b)}
                className="rounded bg-white px-7 py-3 font-bold text-black shadow-lg"
              >
                ▶ Play
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onOpen(b)}
                className="rounded bg-white/25 px-7 py-3 font-bold text-white backdrop-blur"
              >
                ⓘ More Info
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex gap-2">
          {banners.map((x, idx) => (
            <button
              key={x.id}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === i ? "w-10 bg-[#e50914]" : "w-4 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}