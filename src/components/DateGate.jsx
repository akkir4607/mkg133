import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CORRECT = ["2", "1"]; // any date works, this is just the "hint"

export default function DateGate({ onUnlock }) {
  const [d, setD] = useState("");
  const [m, setM] = useState("");
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const dd = parseInt(d, 10);
    const mm = parseInt(m, 10);
    if (!dd || !mm || dd < 1 || dd > 31 || mm < 1 || mm > 12) {
      setErr("Hmm, that date doesn't exist. Try again 🎂");
      return;
    }
    setErr("");
    onUnlock(`${String(dd).padStart(2, "0")}/${String(mm).padStart(2, "0")}`);
  };

  const box =
    "w-24 sm:w-28 rounded-md border border-white/25 bg-black/60 py-4 text-center text-3xl font-bold text-white outline-none transition focus:border-[#e50914] focus:shadow-[0_0_25px_rgba(229,9,20,.5)]";

  return (
    <motion.div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.7 }}
    >
      <div
        className="absolute inset-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: `url(https://picsum.photos/seed/gatebg/1600/900)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
      <motion.div
        className="absolute h-[60vh] w-[60vh] rounded-full bg-[#e50914]/20 blur-[130px]"
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.form
        onSubmit={submit}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="relative z-10 w-full max-w-lg rounded-2xl border border-white/10 bg-black/70 p-8 backdrop-blur-xl"
      >
        <p className="text-center text-xs uppercase tracking-[0.4em] text-[#e50914]">Access Locked</p>
        <h2 className="mt-3 text-center text-3xl sm:text-4xl font-black text-white">
          Enter the Special Date
        </h2>
        <p className="mt-2 text-center text-sm text-white/60">
          Type the day &amp; month of the world's best day 🎉
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <div>
            <input
              value={d}
              onChange={(e) => setD(e.target.value.replace(/\D/g, "").slice(0, 2))}
              placeholder="DD"
              inputMode="numeric"
              className={box}
            />
            <p className="mt-2 text-center text-xs uppercase tracking-widest text-white/40">Day</p>
          </div>
          <span className="pb-6 text-3xl text-white/40">/</span>
          <div>
            <input
              value={m}
              onChange={(e) => setM(e.target.value.replace(/\D/g, "").slice(0, 2))}
              placeholder="MM"
              inputMode="numeric"
              className={box}
            />
            <p className="mt-2 text-center text-xs uppercase tracking-widest text-white/40">Month</p>
          </div>
        </div>

        <AnimatePresence>
          {err && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-center text-sm text-[#e50914]"
            >
              {err}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="mt-8 w-full rounded-md bg-[#e50914] py-4 text-lg font-bold text-white shadow-[0_0_35px_rgba(229,9,20,.45)]"
        >
          Unlock the Surprise
        </motion.button>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-white/40">Quick pick:</span>
          {["01/01", "14/02", `${CORRECT[0]}${CORRECT[1]}/06`, "25/12"].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => {
                const [a, b] = q.split("/");
                setD(a);
                setM(b);
              }}
              className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70 transition hover:border-[#e50914] hover:bg-[#e50914]/20 hover:text-white"
            >
              {q}
            </button>
          ))}
        </div>
      </motion.form>
    </motion.div>
  );
}
