"use client"

import { motion, useInView } from "framer-motion"
import { useState, useRef } from "react"
import Link from "next/link"
import {
  Send,
  Twitter,
  Shield,
  Flame,
  Globe,
  Coins,
} from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
transition: {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
},
  },
}

export function Footer() {
  const footerRef = useRef(null)

  const isInView = useInView(footerRef, {
    once: true,
    margin: "-100px",
  })

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#050505] pt-28 pb-10"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Glow */}
      <div className="absolute left-[10%] top-[10%] h-[420px] w-[420px] rounded-full bg-[#0fb400]/10 blur-[140px] animate-breathing-green" />

      <div className="absolute right-[10%] top-[20%] h-[380px] w-[380px] rounded-full bg-[#034abd]/10 blur-[140px] animate-breathing-blue" />

      <div className="absolute bottom-[-10%] left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#be0000]/10 blur-[140px] animate-breathing-red" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        
        {/* TOP CTA */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-[11px] uppercase tracking-[0.35em] text-[#AFFF00] backdrop-blur-xl">
            <Shield className="h-3 w-3" />
            Join The Legion
          </div>

          <h2 className="mt-8 text-5xl font-black leading-none tracking-tight text-white md:text-7xl">
            THE GUARDIAN
            <span className="mt-2 block bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000] bg-clip-text text-transparent">
              AWAITS YOU
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            Enter the arena. Spread the legend. Become part of the
            unstoppable force driving CLUMAZA into the future.
          </p>
        </motion.div>

        {/* CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="mx-auto mb-20 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          {/* Telegram */}
          <motion.a
            href="https://t.me/ClumazaETH"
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
                JOIN THE GUARDIAN
              </span>
            </div>
          </motion.a>

          {/* Twitter/X */}
          <motion.a
            href="https://x.com/CLUMAZAETH"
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
                FOLLOW THE GUARDIAN
              </span>
            </div>
          </motion.a>
        </motion.div>

        {/* SOCIALS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{
            duration: 0.8,
            delay: 0.3,
          }}
          className="flex flex-col items-center justify-between gap-8 border-t border-white/10 pt-10 md:flex-row"
        >
          {/* Logo */}
          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#AFFF00]/10">
              <Shield className="h-6 w-6 text-[#AFFF00]" />
            </div>

            <div>
              <h3 className="text-2xl font-black tracking-tight text-white">
                CLUMAZA
              </h3>

              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                Apex Guardian
              </p>
            </div>
          </motion.div>

          {/* Social Buttons */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://t.me/ClumazaETH"
              whileHover={{
                y: -4,
                scale: 1.05,
              }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#0fb400]/30 hover:text-[#AFFF00]"
            >
              <Send className="h-5 w-5" />
            </motion.a>

            <motion.a
              href="https://x.com/CLUMAZAETH"
              whileHover={{
                y: -4,
                scale: 1.05,
              }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#034abd]/30 hover:text-[#034abd]"
            >
              <Twitter className="h-5 w-5" />
            </motion.a>

            <motion.a
              href="#"
              whileHover={{
                y: -4,
                scale: 1.05,
              }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#ff7b00]/30 hover:text-[#ff7b00]"
            >
              <Globe className="h-5 w-5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center md:flex-row"
        >
          <p className="text-sm text-white/30">
            © 2026 CLUMAZA. All rights reserved.
          </p>

          <p className="text-xs uppercase tracking-[0.25em] text-white/20">
            NOT BEAST • NOT MACHINE • NOT MYTH
          </p>
        </motion.div>
      </div>

      {/* Massive Background Text */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute bottom-[-40px] left-1/2 -translate-x-1/2 select-none text-[6rem] font-black leading-none text-white/[0.02] md:text-[14rem]"
      >
        CLUMAZA
      </motion.div>
    </footer>
  )
}