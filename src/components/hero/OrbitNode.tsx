import { motion, useReducedMotion } from "motion/react";
import type { OrbitNodeData } from "../../data/orbit.ts";

type OrbitNodeProps = {
  node: OrbitNodeData;
  delay: number;
  active?: boolean;
};

export function OrbitNode({ node, delay, active = false }: OrbitNodeProps) {
  const reduce = useReducedMotion();
  const left = `${(node.x / 532) * 100}%`;
  const top = `${(node.y / 336) * 100}%`;

  return (
    <div className="absolute w-[18%] -translate-x-1/2 -translate-y-1/2" style={{ left, top }}>
      <motion.div
        className={`flex aspect-square items-center justify-center rounded-full border bg-[#171717] ${active ? "border-[#D81A37] shadow-[0_0_0_1px_rgba(216,26,55,0.85)]" : "border-white/15"}`}
        initial={reduce ? false : { opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {node.text ? (
          <span className="text-[clamp(0.85rem,1.6vw,1.35rem)] font-bold tracking-tight text-brand">
            {node.text}
          </span>
        ) : (
          <img
            src={node.src}
            alt=""
            className="object-contain"
            style={{ width: `${node.imageSize}%` }}
          />
        )}
      </motion.div>
    </div>
  );
}
