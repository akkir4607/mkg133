import React from "react";
import { motion } from "framer-motion";
import outroVideo from "../images/100.mp4";

const outro = {
  video: outroVideo,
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
      className="mx-auto flex max-w-4xl flex-col items-center px-4 py-16 sm:px-8"
    >
      <div className="w-full overflow-hidden rounded-xl bg-[#181818] shadow-2xl">
        <video
          src={outro.video}
          className="max-h-[80vh] w-full bg-black object-contain"
          autoPlay
          muted
          loop
          playsInline
          controls
        />
      </div>

      <p className="mt-8 max-w-2xl text-center text-lg sm:text-xl font-medium leading-relaxed text-white/85">
        {outro.paragraph}
      </p>
    </motion.section>
  );
}