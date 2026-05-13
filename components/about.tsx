"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  })

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      {/* Background Base */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Animated Glow */}
      <div className="absolute left-[10%] top-[5%] h-[420px] w-[420px] rounded-full bg-[#0fb400]/10 blur-[140px] animate-breathing-green" />

      <div className="absolute right-[8%] top-[25%] h-[360px] w-[360px] rounded-full bg-[#034abd]/10 blur-[150px] animate-breathing-blue" />

      <div className="absolute bottom-[5%] left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[#be0000]/10 blur-[140px] animate-breathing-red" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light bg-[url('/images/noise.png')]" />

      <div
        ref={ref}
        className="relative z-10 mx-auto max-w-7xl px-6"
      >
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-[11px] uppercase tracking-[0.35em] text-[#AFFF00] backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#AFFF00] animate-pulse" />
            The Apex Guardian
          </span>

          <h2 className="mt-8 text-5xl font-black leading-none tracking-tight text-white md:text-7xl">
            THE ORIGIN OF
            <span className="mt-2 block bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000] bg-clip-text text-transparent animate-gradient-left">
              CLUMAZA
            </span>
          </h2>

          <div className="mx-auto mt-8 h-[2px] w-28 rounded-full bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000]" />
        </motion.div>

        {/* Main Layout */}
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -left-6 top-0 h-full w-[2px] bg-gradient-to-b from-[#0fb400] via-[#034abd] to-[#be0000]" />

            <div className="space-y-8 pl-8">
              <p className="text-lg leading-relaxed text-white/75 md:text-xl">
                Forged from the fusion of three ancient spirits —
                <span className="font-bold text-[#034abd]"> CLUTCH </span>
                the Eagle of the United States,
                <span className="font-bold text-[#be0000]"> MAPLE </span>
                the Moose of Canada, And
                <span className="font-bold text-[#0fb400]"> ZAVU </span>
                the Jaguar of Mexico.
              </p>

              <p className="text-lg leading-relaxed text-white/65">
                CLUMAZA was born as the Apex Guardian of the World Cup 2026 era. Created
                from the spirit of the nations hosting the world's greatest
                tournament, it represents the unity of strength, speed, and
                vision.
              </p>

              <p className="text-lg leading-relaxed text-white/65">
                A legendary warrior forged to protect the stadium arena, ignite the football fans,
                and inspire a new generation of fearless champions across the
                world.
              </p>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl">
                <p className="text-2xl font-black uppercase leading-snug text-white md:text-3xl">
                  Not just to watch the game.
                  <span className="mt-2 block text-[#AFFF00]">
                    But to dominate it.
                  </span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl">
              
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0fb400]/5 via-transparent to-[#be0000]/5" />

              <div className="relative z-10">
                <span className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Guardian Core
                </span>

                <h3 className="mt-5 text-3xl font-black text-white md:text-4xl">
                  Evolution.
                  <br />
                  Power.
                  <br />
                  Victory.
                </h3>

                <div className="mt-10 space-y-5">

                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 p-5">
                    <div className="h-4 w-4 rounded-full bg-[#034abd]" />

                    <div>
                      <p className="font-bold text-[#034abd]">
                        CLUTCH
                      </p>

                      <p className="text-sm text-white/50">
                        Vision • Precision • Dominance
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 p-5">
                    <div className="h-4 w-4 rounded-full bg-[#be0000]" />

                    <div>
                      <p className="font-bold text-[#be0000]">
                        MAPLE
                      </p>

                      <p className="text-sm text-white/50">
                        Strength • Endurance • Power
                      </p>
                    </div>
                  </div>
                </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 p-5">
                    <div className="h-4 w-4 rounded-full bg-[#0fb400]" />

                    <div>
                      <p className="font-bold text-[#0fb400]">
                        ZAVU
                      </p>

                      <p className="text-sm text-white/50">
                        Speed • Instinct • Aggression
                      </p>
                    </div>
                  </div>

                <div className="mt-10 border-t border-white/10 pt-6">
                  <p className="text-sm leading-relaxed text-white/40">
                    Not beast. Not machine. Not myth.
                    <br />
                    A symbol of evolution, power, and victory.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}