import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { orbitNodes, orbitRails, orbitView } from "../../data/orbit.ts";
import { OrbitNode } from "./OrbitNode.tsx";

export function OrbitGraph() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % orbitRails.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div
      className="relative mx-auto aspect-[532/336] w-full max-w-[560px]"
      role="img"
      aria-label="Monetunes linked to PRS, GEMA, SACEM, ASCAP, JASRAC, and 200 more collection societies"
    >
      <svg
        viewBox={`0 0 ${orbitView.width} ${orbitView.height}`}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {orbitRails.map((path) => (
          <path key={path} d={path} fill="none" stroke="rgba(249,249,249,0.18)" strokeWidth="1.25" />
        ))}
        {reduce ? null : (
          <motion.path
            key={active}
            d={orbitRails[active]}
            fill="none"
            stroke="#D81A37"
            strokeWidth="2.6"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="0.2 1"
            initial={{ strokeDashoffset: 0.2, opacity: 1 }}
            animate={{ strokeDashoffset: -1, opacity: [1, 1, 0] }}
            transition={{ duration: 1.15, ease: [0.35, 0, 0.65, 1] }}
          />
        )}
      </svg>

      {orbitNodes.map((node, index) => (
        <OrbitNode
          key={node.id}
          node={node}
          delay={0.25 + index * 0.06}
          active={!reduce && index === active}
        />
      ))}

      <div className="absolute top-1/2 left-1/2 w-[24.8%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {!reduce
            ? [0, 1].map((ring) => (
              <motion.span
                key={ring}
                className="absolute inset-0 rounded-xl border-[3px] border-[#D81A37]"
                initial={{ opacity: 0.9, scale: 1 }}
                animate={{ opacity: 0, scale: 1.22 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: ring * 1.1,
                  ease: "easeOut",
                }}
              />
            ))
            : null}
          <motion.div
            className="relative flex aspect-square items-center justify-center rounded-xl bg-brand"
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/mark-white.png" alt="" className="w-[54%]" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
