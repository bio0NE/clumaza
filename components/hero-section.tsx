"use client"

import Image from "next/image"
import { useState, useEffect, useRef } from "react"

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [needsPermission, setNeedsPermission] = useState(false)
  const [gyroActive, setGyroActive] = useState(false)
  const [shouldAnimate, setShouldAnimate] = useState(false)
  const [isClient, setIsClient] = useState(false)

  const frameRef = useRef<number | null>(null)
  const lastUpdateRef = useRef<number>(0)

  const requestOrientation = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === "function") {
      try {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission()

        if (permissionState === "granted") {
          setNeedsPermission(false)
          setGyroActive(true)
          setShouldAnimate(true)
        }
      } catch (error) {
        console.error("Permission denied:", error)
      }
    } else {
      setNeedsPermission(false)
      setGyroActive(true)
      setShouldAnimate(true)
    }
  }

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / window.innerWidth
      const y = (e.clientY - window.innerHeight / 2) / window.innerHeight

      setMousePosition({ x, y })
    }

    const handleOrientation = (e: DeviceOrientationEvent) => {
      const now = Date.now()

      if (now - lastUpdateRef.current < 16) return

      lastUpdateRef.current = now

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
      }

      frameRef.current = requestAnimationFrame(() => {
        const isLandscape = window.innerWidth > window.innerHeight

        let x = 0

        if (isLandscape) {
          const beta = e.beta || 0
          x = Math.max(-1, Math.min(1, beta / 45))
        } else {
          const gamma = e.gamma || 0
          x = Math.max(-1, Math.min(1, gamma / 45))
        }

        setMousePosition({ x, y: 0 })
      })
    }

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    const isTablet =
      /iPad|Android/i.test(navigator.userAgent) && window.innerWidth >= 768

    const isTouchDevice =
      isMobile || isTablet || "ontouchstart" in window || navigator.maxTouchPoints > 0

    if (isTouchDevice) {
      if (typeof (DeviceOrientationEvent as any).requestPermission === "function") {
        setNeedsPermission(true)
      } else {
        setGyroActive(true)
        setShouldAnimate(true)
      }
    } else {
      window.addEventListener("mousemove", handleMouseMove)
      setShouldAnimate(true)
    }

    if (gyroActive) {
      window.addEventListener("deviceorientation", handleOrientation)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("deviceorientation", handleOrientation)

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [gyroActive])

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-black">
      {/* Permission Overlay */}
      {needsPermission && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80">
          <button
            onClick={requestOrientation}
            className="rounded-xl border border-orange-400/40 bg-orange-600 px-8 py-4 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-orange-500"
          >
            Enable Parallax Effect
          </button>
        </div>
      )}

      {/* Background Earth */}
      <div
        className={`absolute inset-0 ${shouldAnimate ? "zoom-layer-1" : ""}`}
        style={{
          transform: `translate3d(${mousePosition.x * 30}px, ${
            mousePosition.y * 30
          }px, 0)`,
          width: "130%",
          height: "130%",
          left: "-15%",
          top: "-15%",
          willChange: "transform",
        }}
      >
        <Image
          src="/images/earth.png"
          alt="Earth"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Meteorite Rain */}
      {isClient && (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 5.5 }}>
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="meteorite"
              style={{
                left: `${70 + Math.random() * 30}%`,
                animationDelay: `${Math.random() * 15}s`,
                animationDuration: `${4 + Math.random() * 6}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Starship */}
      <div
        className={`absolute z-[5] ${
          shouldAnimate ? "zoom-layer-starship" : ""
        }`}
        style={{
          transform: `translate3d(${mousePosition.x * 50}px, ${
            mousePosition.y * 50
          }px, 0) scale(0.75)`,
          width: "800px",
          height: "800px",
          left: "130px",
          top: "20px",
          willChange: "transform",
        }}
      >
        <Image
          src="/images/star.png"
          alt="Starship"
          fill
          className="object-contain opacity-90"
        />
      </div>

      {/* Mid Layer */}
      <div
        className={`absolute inset-0 z-[6] ${shouldAnimate ? "zoom-layer-2" : ""}`}
        style={{
          transform: `translate3d(${mousePosition.x * 60}px, ${
            mousePosition.y * 60
          }px, 0)`,
          width: "105%",
          height: "105%",
          left: "-2.5%",
          top: "0%",
          willChange: "transform",
        }}
      >
        <Image
          src="/images/mars-2.png"
          alt="Mars"
          fill
          className="object-cover"
        />
      </div>

      {/* Mascot */}
      <div
        className={`absolute inset-0 z-[15] ${
          shouldAnimate ? "zoom-layer-3" : ""
        }`}
        style={{
          transform: `translate3d(${mousePosition.x * 120}px, ${
            mousePosition.y * 120
          }px, 0)`,
          width: "110%",
          height: "110%",
          left: "-5%",
          top: "18%",
          willChange: "transform",
        }}
      >
        <Image
          src="/images/mascot.png"
          alt="CLUMAZA Mascot"
          fill
          className="object-contain"
        />
      </div>

      {/* Content */}
      <div
        className={`absolute inset-0 z-[20] flex items-center justify-center px-4 sm:px-6 ${
          shouldAnimate ? "zoom-layer-text" : ""
        }`}
      >
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center text-center pointer-events-none translate-y-5 px-4 py-8 sm:px-6 sm:py-10">
          <div className="absolute inset-0 rounded-[48px] border border-white/20 bg-white/10 shadow-[0_0_120px_rgba(255,255,255,0.12)] backdrop-blur-[45px]" />
          <div className="absolute inset-x-16 top-6 h-14 rounded-full border border-[#3dff96]/20 bg-[#d5ffe5]/15 blur-2xl" />
          <div className="absolute inset-x-20 bottom-10 h-16 rounded-full border border-[#a5fff7]/25 bg-[#d8ffff]/15 blur-3xl" />

          <div className="relative z-10 flex w-full flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center text-[32px] font-black uppercase tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-[#0fb400] via-[#034abd] to-[#be0000] drop-shadow-[0_0_35px_rgba(255,255,255,0.25)] sm:text-[72px] md:text-[96px] lg:text-[120px]">
              CLUMAZA
            </div>

            <h1 className="max-w-4xl text-3xl font-black uppercase leading-[1.02] text-white drop-shadow-[0_8px_40px_rgba(0,0,0,0.8)] sm:text-5xl md:text-6xl lg:text-7xl">
              THE APEX GUARDIAN
              <span className="mt-2 block text-[#d9ffda] drop-shadow-[0_0_18px_rgba(116,255,144,0.65)]">
                HAS AWAKENED
              </span>
            </h1>

            <p className="max-w-3xl text-sm leading-relaxed text-[#e5f7ff] drop-shadow-[0_3px_12px_rgba(0,0,0,0.75)] sm:text-base md:text-lg">
              Forged from the spirits of the Moose, Jaguar, and Eagle,
              CLUMAZA rises as the ultimate symbol of power, speed,
              and dominance for the new era of 2026.
            </p>

            <div className="mt-6 flex flex-col gap-3 text-center pointer-events-auto sm:mt-8 sm:flex-row sm:justify-center">
              <button className="rounded-full border border-[#53ff83]/40 bg-[#0f270f]/90 px-8 py-4 text-sm font-black uppercase tracking-[0.24em] text-white shadow-[0_0_35px_rgba(92,255,160,0.28)] transition-all duration-300 hover:scale-[1.02] hover:border-[#75ffaa] hover:bg-[#0f300e]/95 sm:px-10 sm:py-5 sm:text-base">
                BUY $CLUMAZA
              </button>

              <a href="https://t.me/ClumazaETH" className="inline-block">
                <button className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-black uppercase tracking-[0.24em] text-white shadow-[0_0_30px_rgba(255,255,255,0.16)] backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-[#6df3a4] hover:bg-[#0b190e]/90 sm:px-10 sm:py-5 sm:text-base">
                  JOIN THE GUARDIANS
                </button>
              </a>
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[#8dffba] drop-shadow-[0_0_16px_rgba(110,255,160,0.25)] sm:text-sm">
              BORN FROM UNITY · BUILT FOR CONQUEST
            </p>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .zoom-layer-1 {
          animation: zoomOut1 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .zoom-layer-starship {
          animation: zoomOutStarship 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .zoom-layer-2 {
          animation: zoomOut2 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .zoom-layer-3 {
          animation: zoomOut3 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .zoom-layer-text {
          animation: zoomOutText 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes zoomOut1 {
          0% {
            scale: 1.3;
          }
          100% {
            scale: 1;
          }
        }

        @keyframes zoomOutStarship {
          0% {
            scale: 1.5;
          }
          100% {
            scale: 0.75;
          }
        }

        @keyframes zoomOut2 {
          0% {
            scale: 2.5;
            filter: blur(20px);
          }

          50% {
            filter: blur(10px);
          }

          100% {
            scale: 1;
            filter: blur(0px);
          }
        }

        @keyframes zoomOut3 {
          0% {
            scale: 8;
            filter: blur(40px);
            opacity: 0;
          }

          30% {
            filter: blur(25px);
            opacity: 0.3;
          }

          70% {
            filter: blur(10px);
            opacity: 0.7;
          }

          100% {
            scale: 1;
            filter: blur(0px);
            opacity: 1;
          }
        }

        @keyframes zoomOutText {
          0% {
            scale: 1.8;
            opacity: 0;
            filter: blur(20px);
          }

          100% {
            scale: 1;
            opacity: 1;
            filter: blur(0px);
          }
        }

        .letter-rotate {
          animation: rotateText 1.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes rotateText {
          0% {
            transform: rotateY(90deg);
            filter: blur(30px);
            opacity: 0;
          }

          100% {
            transform: rotateY(0deg);
            filter: blur(0px);
            opacity: 1;
          }
        }

        .meteorite {
          position: absolute;
          width: 3px;
          height: 3px;
          background: linear-gradient(45deg, #ffffff, #ffff00, #ff6b35);
          border-radius: 50%;
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.8), 0 0 30px rgba(255, 255, 0, 0.6), 0 0 45px rgba(255, 107, 53, 0.4);
          animation: meteoriteFall linear infinite;
          top: -10px;
        }

        @keyframes meteoriteFall {
          0% {
            transform: translateY(-10px) translateX(0px) rotate(0deg);
            opacity: 1;
          }

          10% {
            opacity: 1;
          }

          90% {
            opacity: 1;
          }

          100% {
            transform: translateY(110vh) translateX(-120vw) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}