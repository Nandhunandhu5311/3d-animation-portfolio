"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {

  /* ---------------- SECTION 1 ---------------- */
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -120]);
  const blur1 = useTransform(scrollYProgress, [0, 0.25], ["blur(0px)", "blur(8px)"]);

  /* ---------------- SECTION 2 ---------------- */
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.55], [80, -80]);
  const blur2 = useTransform(scrollYProgress, [0.25, 0.55], ["blur(8px)", "blur(0px)"]);

  /* ---------------- SECTION 3 ---------------- */
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.85], [80, -80]);
  const blur3 = useTransform(scrollYProgress, [0.55, 0.85], ["blur(8px)", "blur(0px)"]);

  return (
    <div className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">

        {/* Background Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />

        {/* -------- SECTION 1 -------- */}
        <motion.div
          style={{
            opacity: opacity1,
            y: y1,
            filter: blur1,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 will-change-transform"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-neutral-200 to-neutral-600 drop-shadow-2xl mb-4">
            Nandhakumar <br className="hidden md:block" /> Saravanan.
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-light text-neutral-400 tracking-wide drop-shadow-xl mt-4">
            Creative Developer.
          </p>
        </motion.div>

        {/* -------- SECTION 2 -------- */}
        <motion.div
          style={{
            opacity: opacity2,
            y: y2,
            filter: blur2,
          }}
          className="absolute inset-0 flex flex-col justify-center items-start px-12 md:px-32 max-w-5xl mx-auto w-full will-change-transform"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white drop-shadow-2xl leading-[1.1]">
            I build digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 pr-2">
              experiences.
            </span>
          </h2>
        </motion.div>

        {/* -------- SECTION 3 -------- */}
        <motion.div
          style={{
            opacity: opacity3,
            y: y3,
            filter: blur3,
          }}
          className="absolute inset-0 flex flex-col justify-center items-end text-right px-12 md:px-32 max-w-5xl mx-auto w-full will-change-transform"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white drop-shadow-2xl leading-[1.1]">
            Bridging design <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-500">
              and engineering.
            </span>
          </h2>
        </motion.div>

      </div>
    </div>
  );
}