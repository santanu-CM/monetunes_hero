import { motion, useReducedMotion } from "motion/react";
import { RoyaltySearch } from "./RoyaltySearch.tsx";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function FindRoyalties() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
      }}
    >
      <motion.h1
        variants={reduce ? undefined : fadeUp}
        className="max-w-[11ch] text-[2.65rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.5rem] lg:leading-[4.5rem] lg:tracking-[-0.025em]"
      >
        Find royalties
        <br />
        you’re <span className="text-brand">owed</span>.
      </motion.h1>
      <motion.p
        variants={reduce ? undefined : fadeUp}
        className="mt-5 max-w-[34rem] text-base leading-7 text-muted sm:text-lg"
      >
        Monetunes scans 200+ collection societies to find black box royalties that belong to you.
        Keep 100% ownership.
      </motion.p>
      <motion.div variants={reduce ? undefined : fadeUp} className="mt-7">
        <RoyaltySearch />
      </motion.div>
    </motion.div>
  );
}
