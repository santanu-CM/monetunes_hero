import { motion, useReducedMotion } from "motion/react";
import { societyLogos } from "../../data/societies.ts";
import { MarqueeLogo } from "./MarqueeLogo.tsx";

export function SocietyMarquee() {
  const reduce = useReducedMotion();
  const copies = reduce ? [societyLogos] : [societyLogos, societyLogos];

  return (
    <section aria-label="Collection societies" className="border-t border-white/8 pt-7 pb-10 md:pb-14">
      <p className="text-center text-[11px] font-medium tracking-[0.28em] text-white/45 uppercase">
        We reconcile across 200+ societies
      </p>
      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-canvas to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-canvas to-transparent sm:w-20" />
        <motion.div
          className="flex w-max"
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={reduce ? undefined : { duration: 38, ease: "linear", repeat: Infinity }}
        >
          {copies.map((group, copyIndex) => (
            <ul key={copyIndex} className="flex items-center gap-14 pr-14 sm:gap-16 sm:pr-16">
              {group.map((logo) => (
                <li key={`${copyIndex}-${logo.name}`} className="shrink-0">
                  <MarqueeLogo logo={logo} />
                </li>
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
