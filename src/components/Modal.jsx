import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const wide = (seed) => img(seed, 1600, 900);

export default function Modal({ item, onClose }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setPlaying(false);
  }, [item]);

  const handlePlay = () => {
    if (item?.video && videoRef.current) {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPlaying(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 sm:p-10 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 22, stiffness: 220 }}
            className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-[#181818] shadow-2xl"
          >
            <div className="relative bg-black">
              {item.video ? (
                <video
                  ref={videoRef}
                  src={item.video}
                  className="max-h-[80vh] w-full bg-black object-contain"
                  preload="metadata"
                  playsInline
                  controls={playing}
                  muted={!playing}
                  onEnded={() => setPlaying(false)}
                  onPause={() => setPlaying(false)}
                  onPlay={() => setPlaying(true)}
                />
              ) : (
                <img
                  src={item.image || wide(item.seed)}
                  alt={item.title}
                  className="max-h-[80vh] w-full object-contain"
                />
              )}

              {!playing && (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
              )}

              <button
                onClick={handleClose}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:rotate-90 hover:bg-[#e50914]"
              >
                ✕
              </button>

              {!playing && (
                <h2 className="absolute bottom-4 left-6 pr-6 text-2xl sm:text-4xl font-black text-white drop-shadow-lg">
                  {item.title}
                </h2>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="font-semibold text-green-500">100% Match</span>
                <span className="text-white/60">2026</span>
                <span className="border border-white/40 px-1.5 text-xs text-white/70">HD</span>
                <span className="rounded bg-[#e50914] px-2 py-0.5 text-xs font-bold text-white">
                  BIRTHDAY SPECIAL
                </span>
              </div>
              <p className="mt-4 text-white/80">{item.desc}</p>
              <p className="mt-4 text-sm text-white/50">
                Starring: Pritika · Genre: Comedy, Friendship, Pure Joy · Runtime: A lifetime
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {!playing && (
                  <motion.button
                    onClick={handlePlay}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded bg-white px-6 py-2.5 font-bold text-black"
                  >
                    ▶ Play
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded bg-white/20 px-6 py-2.5 font-bold text-white"
                >
                  + My List
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}