import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Hero from "./Hero";
import Row from "./Row";
import Modal from "./Modal";
import Outro from "./Outro";

import pehlaDinImg from "../images/8.png";
import garbaWalaImg from "../images/9.png";
import hauskhasDiaryImg from "../images/10.png";
import bunk from "../images/11.png";
import selfie from "../images/12.jpg";
import waitingVideo from "../images/50.mp4";
import waitingg from "../images/13.png";
import speedRunImg from "../images/14.png";
import speedRunVideo from "../images/51.mp4";
import bakchodiImg from "../images/15.jpg";
import bakchodiVideo from "../images/52.mp4";
import danishThingsImg from "../images/16.png";
import danishThingsVideo from "../images/53.mp4";

const mk = (title, seed, desc, image, video) => ({
  id: seed,
  title,
  seed,
  desc,
  image,
  video,
});

const rows = [
  {
    title: "Story-time",
    items: [
      mk(
        "Pehla Din",
        "sass",
        "After 1st year, at Pitch-Deck thing we met and we met each other.",
        pehlaDinImg
      ),
      mk(
        "Gabra wala Event",
        "selfie",
        "Our first event we attended together.",
        garbaWalaImg
      ),
      mk(
        "Hauskhas Diary",
        "gossip",
        "us din phli baar pritika ne 2 ghnte Iffco chowk p wait karwaya then, Ghumne gaye with group but lot of bande hogye the toh us din pata chala Ayush, Pritika and me are perfect for dayout",
        hauskhasDiaryImg
      ),
      mk(
        "Bunk",
        "bunk",
        "Dhoop sekne, sonu rana mam se darke bunk karte the, kbhi basketball ground m.",
        bunk
      ),
      mk(
        "Snow Flakesssssss banayegeee",
        "Winter carnival",
        "Hume pritika ji gyaan dete hue selfie board kaise decorate karna hai, sbb jagah se ideas lene k baad fr invitation card bhi banaye, sofia mam ne daant diya tha.",
        selfie
      ),
    ],
  },
  {
    title: "Because you were born today",
    items: [
      mk(
        "1 Hour Waiting",
        "cake1",
        "A sweet rebellion.",
        waitingg,
        waitingVideo
      ),
      mk(
        "Speed Run: The Movie",
        "wish",
        "Close your eyes. Make it count.",
        speedRunImg,
        speedRunVideo
      ),
      mk(
        "Bakchodi wale nashe",
        "confetti",
        "Weather warning: pure joy.",
        bakchodiImg,
        bakchodiVideo
      ),
      mk(
        "Danish Things",
        "candle",
        "The one-take miracle.",
        danishThingsImg,
        danishThingsVideo
      ),
    ],
  },
];

function Navbar({ profile, onSwitch }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const h = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 transition-all duration-500 sm:px-12 ${
        solid ? "bg-[#141414]/95 shadow-lg backdrop-blur" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center gap-6">
        <span className="text-xl sm:text-2xl font-black tracking-tighter text-[#e50914]">
          PRITIKAFLIX
        </span>
        <ul className="hidden gap-5 text-sm text-white/80 md:flex">
          {["Home"].map((l) => (
            <li key={l} className="cursor-pointer transition hover:text-white hover:-translate-y-0.5">
              {l}
            </li>
          ))}
        </ul>
      </div>
      <button onClick={onSwitch} className="flex items-center gap-2 group">
        <img
          src={`https://picsum.photos/seed/${profile.seed}/80/80`}
          className="h-8 w-8 rounded transition group-hover:ring-2 ring-white"
          alt=""
        />
        <span className="hidden text-sm text-white/70 group-hover:text-white sm:block">
          {profile.name}
        </span>
      </button>
    </motion.nav>
  );
}

export default function Browse({ profile, onSwitch }) {
  const [active, setActive] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-[#141414] pb-20"
    >
      <Navbar profile={profile} onSwitch={onSwitch} />
      <Hero onOpen={setActive} />
      <div className="relative z-20 -mt-24">
        {rows.map((r, i) => (
          <Row key={r.title} {...r} numbered={i === 3} onOpen={setActive} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mx-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#e50914]/25 via-black to-black p-8 text-center sm:mx-12 sm:p-14"
      >
        <h2 className="text-3xl sm:text-5xl font-black text-white">New Seasons Coming Soon</h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/70"></p>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="mt-6 text-5xl"
        ></motion.div>
      </motion.div>

      <Outro />

      <p className="mt-12 text-center text-xs text-white/30">
        Made with ❤️ by your bestie · PritikaFlix Originals
      </p>

      <Modal item={active} onClose={() => setActive(null)} />
    </motion.div>
  );
}