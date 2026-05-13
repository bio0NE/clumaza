"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Rocket,
  Users,
  Megaphone,
  Globe2,
  Trophy,
  Gamepad2,
  Store,
  Flame,
} from "lucide-react"

const roadmap = [
  {
    phase: "PHASE 1",
    title: "THE AWAKENING",
    color: "#AFFF00",
    icon: Rocket,
    items: [
      "Launch $CLUMAZA",
      "Deploy on Ethereum",
      "Community activation",
      "Viral mascot reveal",
      "Social media invasion",
    ],
  },
  {
    phase: "PHASE 2",
    title: "THE LEGION RISES",
    color: "#034abd",
    icon: Flame,
    items: [
      "Meme campaigns",
      "Influencer partnerships",
      "Trending raids",
      "Animation content",
      "Community contests",
    ],
  },
  {
    phase: "PHASE 3",
    title: "GLOBAL ARENA",
    color: "#ff7b00",
    icon: Globe2,
    items: [
      "Major exchange listings",
      "Merchandise launch",
      "NFT Guardian collection",
      "Gaming integrations",
      "Massive marketing push",
    ],
  },
  {
    phase: "PHASE 4",
    title: "APEX DOMINATION",
    color: "#be0000",
    icon: Trophy,
    items: [
      "Worldwide community expansion",
      "Brand collaborations",
      "Stadium-scale visibility",
      "CLUMAZA becomes legendary",
    ],
  },
]

export function RoadmapSection() {
  const ref = useRef(null)

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  })

  return (
    <section
      id="roadmap"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Glow Effects */}
      <div className="absolute left-[10%] top-[10%] h-[420px] w-[420px] rounded-full bg-[#AFFF00]/10 blur-[140px] animate-breathing-green" />

      <div className="absolute right-[10%] top-[20%] h-[340px] w-[340px] rounded-full bg-[#034abd]/10 blur-[140px] animate-breathing-blue" />

      <div className="absolute bottom-[5%] left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[#be0000]/10 blur-[140px] animate-breathing-red" />

      <div
        ref={ref}
        className="relative z-10 mx-auto max-w-7xl px-6"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-[11px] uppercase tracking-[0.35em] text-[#AFFF00] backdrop-blur-xl">
            <Globe2 className="h-3 w-3" />
            Roadmaps
          </span>

          <h2 className="mt-8 text-5xl font-black leading-none tracking-tight text-white md:text-7xl">
            THE PATH TO
            <span className="mt-2 block bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000] bg-clip-text text-transparent animate-gradient-left">
              DOMINATION
            </span>
          </h2>

          <div className="mx-auto mt-8 h-[2px] w-28 rounded-full bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000]" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#0fb400] via-[#034abd] to-[#be0000] lg:block" />

          <div className="space-y-10">
            {roadmap.map((phase, index) => {
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={phase.phase}
                  initial={{
                    opacity: 0,
                    y: 60,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          y: 0,
                        }
                      : {}
                  }
                  transition={{
                    duration: 0.8,
                    delay: index * 0.12,
                  }}
                  className={`relative flex w-full ${
                    isLeft ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    className="absolute left-1/2 top-10 hidden h-6 w-6 -translate-x-1/2 rounded-full border-4 border-[#050505] lg:block"
                    style={{
                      background: phase.color,
                      boxShadow: `0 0 30px ${phase.color}`,
                    }}
                  />

                  {/* Card */}
                  <motion.div
                    whileHover={{
                      y: -6,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    className="group relative w-full lg:w-[46%]"
                  >
                    {/* Glow */}
                    <div
                      className="absolute -inset-[1px] rounded-[32px] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(135deg, ${phase.color}40, transparent)`,
                      }}
                    />

                    <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl">
                      
                      {/* Top Glow */}
                      <div
                        className="absolute left-0 top-0 h-[2px] w-full"
                        style={{
                          background: `linear-gradient(to right, transparent, ${phase.color}, transparent)`,
                        }}
                      />

                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span
                            className="text-xs font-bold tracking-[0.3em]"
                            style={{
                              color: phase.color,
                            }}
                          >
                            {phase.phase}
                          </span>

                          <h3 className="mt-3 text-3xl font-black text-white">
                            {phase.title}
                          </h3>
                        </div>

                        <div
                          className="flex h-14 w-14 items-center justify-center rounded-2xl"
                          style={{
                            backgroundColor: `${phase.color}15`,
                          }}
                        >
                          <phase.icon
                            className="h-6 w-6"
                            style={{
                              color: phase.color,
                            }}
                          />
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="mt-6 h-px w-full bg-white/10" />

                      {/* Items */}
                      <div className="mt-6 space-y-4">
                        {phase.items.map((item, itemIndex) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, x: -20 }}
                            animate={
                              isInView
                                ? {
                                    opacity: 1,
                                    x: 0,
                                  }
                                : {}
                            }
                            transition={{
                              duration: 0.5,
                              delay:
                                0.3 +
                                index * 0.1 +
                                itemIndex * 0.05,
                            }}
                            className="flex items-start gap-4"
                          >
                            <div
                              className="mt-2 h-2 w-2 rounded-full"
                              style={{
                                background: phase.color,
                              }}
                            />

                            <p className="text-white/70">
                              {item}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Whitepaper Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.8,
            delay: 0.6,
          }}
          className="mt-20 flex justify-center"
        >
          <motion.a
            href="/CLUMAZA_Whitepaper.pdf"
            whileHover={{
              scale: 1.05,
              y: -4,
            }}
            whileTap={{
              scale: 0.98,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-4 text-white backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0fb400]/0 via-[#0fb400]/20 to-[#0fb400]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10 flex items-center gap-3">
              <Globe2 className="h-5 w-5" />
              <span className="font-black tracking-wide">
                READ WHITEPAPER
              </span>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}