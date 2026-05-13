"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Send, Twitter, Shield, Flame } from "lucide-react"

export function CommunitySection() {
  const ref = useRef(null)

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  })

  return (
    <section
      id="community"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Animated Glow */}
      <div className="absolute left-[10%] top-[10%] h-[420px] w-[420px] rounded-full bg-[#0fb400]/10 blur-[140px] animate-breathing-green" />

      <div className="absolute right-[10%] top-[15%] h-[380px] w-[380px] rounded-full bg-[#034abd]/10 blur-[140px] animate-breathing-blue" />

      <div className="absolute bottom-[5%] left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#be0000]/10 blur-[140px] animate-breathing-red" />

      <div
        ref={ref}
        className="relative z-10 mx-auto max-w-6xl px-6"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-[11px] uppercase tracking-[0.35em] text-[#AFFF00] backdrop-blur-xl">
            <Shield className="h-3 w-3" />
            Community Section
          </div>

          <h2 className="mt-8 text-5xl font-black leading-none tracking-tight text-white md:text-7xl">
            JOIN THE
            <span className="mt-2 block bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000] bg-clip-text text-transparent animate-gradient-left">
              LEGION
            </span>
          </h2>

          <div className="mx-auto mt-8 h-[2px] w-28 rounded-full bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000]" />

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="mx-auto mt-10 max-w-3xl"
          >
            <p className="text-xl leading-relaxed text-white/70 md:text-2xl">
              The Guardian grows stronger with every warrior who joins.
            </p>

            <div className="mt-8 space-y-3 text-lg text-white/50 md:text-xl">
              <p>Enter the arena.</p>
              <p>Spread the legend.</p>
              <p>Dominate the timeline.</p>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.25,
            }}
            className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row"
          >
            {/* Telegram */}
            <motion.a
              href="#"
              whileHover={{
                scale: 1.03,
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
              className="group relative overflow-hidden rounded-2xl border border-[#0fb400]/20 bg-[#0fb400] px-8 py-4 text-black"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10 flex items-center gap-3">
                <Send className="h-5 w-5" />
                <span className="font-black tracking-wide">
                  JOIN TELEGRAM
                </span>
              </div>
            </motion.a>

            {/* Twitter/X */}
            <motion.a
              href="#"
              whileHover={{
                scale: 1.03,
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
              <div className="absolute inset-0 bg-gradient-to-r from-[#034abd]/0 via-[#034abd]/20 to-[#034abd]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10 flex items-center gap-3">
                <Twitter className="h-5 w-5" />
                <span className="font-black tracking-wide">
                  FOLLOW ON X
                </span>
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}