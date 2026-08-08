import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Intro from "./components/Intro.jsx";
import DateGate from "./components/DateGate.jsx";
import Profiles from "./components/Profiles.jsx";
import Browse from "./components/Browse.jsx";

export default function App() {
  const [stage, setStage] = useState("intro");
  const [date, setDate] = useState("");
  const [profile, setProfile] = useState(null);

  return (
    <div className="min-h-screen bg-black font-sans text-white">
      <AnimatePresence mode="wait">
        {stage === "intro" && <Intro key="intro" onDone={() => setStage("date")} />}
        {stage === "date" && (
          <DateGate
            key="date"
            onUnlock={(d) => {
              setDate(d);
              setStage("profiles");
            }}
          />
        )}
        {stage === "profiles" && (
          <Profiles
            key="profiles"
            date={date}
            onSelect={(p) => {
              setProfile(p);
              setStage("browse");
            }}
          />
        )}
        {stage === "browse" && profile && (
          <Browse key="browse" profile={profile} onSwitch={() => setStage("profiles")} />
        )}
      </AnimatePresence>
    </div>
  );
}