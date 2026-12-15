import { motion, useReducedMotion } from "motion/react";
import { Container } from "../ui/Container.tsx";
import { FindRoyalties } from "./FindRoyalties.tsx";
import { OrbitGraph } from "./OrbitGraph.tsx";
import { SocietyMarquee } from "./SocietyMarquee.tsx";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="flex min-h-svh flex-col pt-16">
      <Container className="flex flex-1 flex-col">
        <div className="flex flex-1 items-center py-12 sm:py-16">
          <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-8">
            <FindRoyalties />
            <motion.div
              className="hidden md:block"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <OrbitGraph />
            </motion.div>
          </div>
        </div>
        <SocietyMarquee />
      </Container>
    </section>
  );
}
