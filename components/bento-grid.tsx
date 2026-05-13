"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  ShieldCheck,
  Flame,
  Coins,
  Lock,
  Rocket,
  Users,
} from "lucide-react"

const tokenInfo = [
  {
    label: "Name",
    value: "CLUMAZA",
    color: "#AFFF00",
  },
  {
    label: "Symbol",
    value: "$CLUMAZA",
    color: "#0fb400",
  },
  {
    label: "Network",
    value: "ERC-20",
    color: "#034abd",
  },
  {
    label: "Supply",
    value: "26,000,000,000",
    color: "#be0000",
  },
  {
    label: "TAX",
    value: "0% BUY / 0% SELL",
    color: "#AFFF00",
  },
  {
    label: "LIQUIDITY",
    value: "Burned",
    color: "#ff7b00",
  },
  {
    label: "CONTRACT",
    value: "Renounced",
    color: "#00D4FF",
  },
]

const allocations = [
  {
    title: "95%",
    subtitle: "Public Launch",
    color: "#AFFF00",
  },
  {
    title: "2%",
    subtitle: "Marketing",
    color: "#034abd",
  },
  {
    title: "3%",
    subtitle: "Guardians Reserve",
    color: "#be0000",
  },
]

const features = [
  {
    icon: Lock,
    title: "Liquidity Burned",
    color: "#AFFF00",
  },
  {
    icon: Users,
    title: "Community Focused",
    color: "#034abd",
  },
  {
    icon: Rocket,
    title: "Meme Utility Expansion",
    color: "#ff7b00",
  },
  {
    icon: ShieldCheck,
    title: "Future Ecosystem Ready",
    color: "#be0000",
  },
]

export function TokenomicsSection() {
  const ref = useRef(null)

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  })

  return (
    <section
      id="tokenomics"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Glow */}
      <div className="absolute left-[10%] top-[10%] h-[380px] w-[380px] rounded-full bg-[#0fb400]/10 blur-[140px] animate-breathing-green" />

      <div className="absolute right-[5%] top-[20%] h-[340px] w-[340px] rounded-full bg-[#034abd]/10 blur-[150px] animate-breathing-blue" />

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
          className="mb-20 text-center"
        >
          <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-[11px] uppercase tracking-[0.35em] text-[#AFFF00] backdrop-blur-xl">
            <Coins className="h-3 w-3" />
            Tokenomics
          </span>

          <h2 className="mt-8 text-5xl font-black leading-none tracking-tight text-white md:text-7xl">
            THE POWER CORE OF
            <span className="mt-2 block bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000] bg-clip-text text-transparent animate-gradient-left">
              CLUMAZA
            </span>
          </h2>

          <div className="mx-auto mt-8 h-[2px] w-28 rounded-full bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000]" />
        </motion.div>

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#AFFF00]/10">
                <Flame className="h-5 w-5 text-[#AFFF00]" />
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Token Info
                </p>

                <h3 className="text-2xl font-black text-white">
                  Core Data
                </h3>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {tokenInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + index * 0.05,
                  }}
                  className="rounded-2xl border border-white/10 bg-black/30 p-5"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    {item.label}
                  </p>

                  <p
                    className="mt-2 text-lg font-black break-words"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">
            
            {/* Allocation */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                Allocation
              </p>

              <h3 className="mt-3 text-3xl font-black text-white">
                Supply Distribution
              </h3>

              <div className="mt-8 space-y-5">
                {allocations.map((item, index) => (
                  <motion.div
                    key={item.subtitle}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + index * 0.08,
                    }}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <p className="font-semibold text-white">
                        {item.subtitle}
                      </p>

                      <p
                        className="text-2xl font-black"
                        style={{ color: item.color }}
                      >
                        {item.title}
                      </p>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={
                          isInView
                            ? {
                                width: item.title,
                              }
                            : {}
                        }
                        transition={{
                          duration: 1,
                          delay: 0.4 + index * 0.1,
                        }}
                        className="h-full rounded-full"
                        style={{
                          background: item.color,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                Features
              </p>

              <h3 className="mt-3 text-3xl font-black text-white">
                Guardian Protocol
              </h3>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + index * 0.08,
                    }}
                    className="group rounded-2xl border border-white/10 bg-black/30 p-5 transition-all duration-300 hover:border-white/20 hover:bg-black/40"
                  >
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: `${feature.color}15`,
                      }}
                    >
                      <feature.icon
                        className="h-5 w-5"
                        style={{
                          color: feature.color,
                        }}
                      />
                    </div>

                    <p className="font-bold text-white">
                      {feature.title}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}