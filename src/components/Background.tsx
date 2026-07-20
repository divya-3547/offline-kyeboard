import React, { useEffect, useState } from "react";

interface Leaf {
  id: number;
  x: number; // left percentage
  delay: number; // animation delay in seconds
  duration: number; // animation duration in seconds
  size: number; // size in pixels
  rotation: number; // initial rotation
}

interface Butterfly {
  id: number;
  startX: number;
  startY: number;
  duration: number;
  delay: number;
  scale: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface BackgroundProps {
  theme: "light" | "dark";
  practiceMode: boolean; // if true, reduce distraction (slower leaves, fewer butterflies)
}

export default function Background({ theme, practiceMode }: BackgroundProps) {
  const [leaves, setLeaves] = useState<Leaf[]>([]);
  const [butterflies, setButterflies] = useState<Butterfly[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate random falling leaves
    const generatedLeaves: Leaf[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 12,
      size: 15 + Math.random() * 25,
      rotation: Math.random() * 360,
    }));
    setLeaves(generatedLeaves);

    // Generate butterflies
    const generatedButterflies: Butterfly[] = Array.from({ length: practiceMode ? 2 : 5 }).map((_, i) => ({
      id: i,
      startX: Math.random() * 90,
      startY: 30 + Math.random() * 50,
      duration: 15 + Math.random() * 15,
      delay: Math.random() * 5,
      scale: 0.6 + Math.random() * 0.6,
    }));
    setButterflies(generatedButterflies);

    // Generate warm bokeh glow particles
    const generatedParticles: Particle[] = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 4 + Math.random() * 12,
      duration: 6 + Math.random() * 8,
      delay: Math.random() * 6,
    }));
    setParticles(generatedParticles);
  }, [practiceMode]);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden select-none pointer-events-none transition-all duration-1000">
      {/* 1. Base Gradient Layer */}
      <div
        className={`absolute inset-0 transition-colors duration-1000 ${
          theme === "light"
            ? "bg-gradient-to-b from-[#FFFDF5] via-[#FFF2D4] to-[#F1DFC0]" // Soft warm morning forest
            : "bg-gradient-to-b from-[#0d120a] via-[#121c0e] to-[#040603]" // Deep forest dark green/black
        }`}
      />

      {/* 2. Forest Trees Vector Backdrop */}
      <svg
        className="absolute bottom-0 w-full h-[60%] opacity-35 md:opacity-45 filter blur-[1px] transition-all duration-1000"
        viewBox="0 0 1440 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Sun rays or Backlight */}
        <radialGradient
          id="sunGlow"
          cx="50%"
          cy="0%"
          r="80%"
          fx="50%"
          fy="0%"
        >
          <stop offset="0%" stopColor={theme === "light" ? "#FFECA1" : "#f59e0b"} stopOpacity="0.8" />
          <stop offset="50%" stopColor={theme === "light" ? "#FFE28A" : "#172213"} stopOpacity="0.3" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <rect x="0" y="0" width="1440" height="600" fill="url(#sunGlow)" />

        {/* Distant trees layer */}
        <path
          d="M0 600 V400 C150 420 250 380 400 410 C550 440 650 390 800 420 C950 450 1100 380 1250 410 C1350 430 1410 400 1440 400 V600 Z"
          fill={theme === "light" ? "#EAD7B5" : "#121b10"}
        />

        {/* Closer tree silhouettes */}
        <g fill={theme === "light" ? "#C6AE8B" : "#080c06"}>
          {/* Vertical tree trunk vectors */}
          <path d="M120 600 L140 200 L180 200 L200 600 Z" opacity="0.8" />
          <path d="M340 600 L355 100 L375 100 L390 600 Z" opacity="0.7" />
          <path d="M780 600 L800 50 L830 50 L850 600 Z" opacity="0.8" />
          <path d="M1100 600 L1120 150 L1140 150 L1160 600 Z" opacity="0.65" />
          <path d="M1300 600 L1310 250 L1330 250 L1340 600 Z" opacity="0.9" />
        </g>
      </svg>

      {/* 3. Subtle drifting Forest Light Rays */}
      <div
        className={`absolute inset-0 opacity-20 transition-all duration-1000 ${
          practiceMode ? "scale-95 duration-2000" : "animate-pulse"
        }`}
        style={{
          backgroundImage: `repeating-linear-gradient(55deg, transparent, transparent 80px, ${
            theme === "light" ? "rgba(255,248,220,0.4)" : "rgba(255,140,0,0.15)"
          } 120px, ${
            theme === "light" ? "rgba(255,248,220,0.4)" : "rgba(255,140,0,0.15)"
          } 160px, transparent 200px)`,
          filter: "blur(15px)",
        }}
      />

      {/* 4. Warm glowing floating bokeh particles */}
      {particles.map((p) => (
        <div
          key={`part-${p.id}`}
          className="absolute rounded-full pointer-events-none mix-blend-screen transition-all"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: theme === "light" ? "#FFE9A6" : "#FFAE58",
            opacity: 0.15 + Math.random() * 0.35,
            filter: "blur(3px)",
            animation: `float-bokeh ${p.duration}s ease-in-out infinite alternate`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* 5. Falling Autumn Leaves */}
      {leaves.map((l) => (
        <svg
          key={`leaf-${l.id}`}
          className="absolute pointer-events-none origin-center"
          style={{
            left: `${l.x}%`,
            top: `-50px`,
            width: `${l.size}px`,
            height: `${l.size}px`,
            opacity: 0.7,
            animation: `fall-leaves ${practiceMode ? l.duration * 1.5 : l.duration}s linear infinite`,
            animationDelay: `${l.delay}s`,
            transform: `rotate(${l.rotation}deg)`,
          }}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Detailed maple / autumn leaf paths */}
          <path
            d="M12 2C11.5 4 9 6 7 7C5 8 3 8 2 9C4 10 6 10.5 7 12C8 13.5 7.5 16 8.5 17C9.5 18 11 16 12 15C13 16 14.5 18 15.5 17C16.5 16 16 13.5 17 12C18 10.5 20 10 22 9C21 8 19 8 17 7C15 6 12.5 4 12 2Z"
            fill={
              l.id % 3 === 0
                ? theme === "light"
                  ? "#D46A43" // Rich Amber
                  : "#9C422D"
                : l.id % 3 === 1
                ? theme === "light"
                  ? "#F0A04B" // Golden Gold
                  : "#C96E2E"
                : theme === "light"
                ? "#6B8E23" // Forest Green highlight
                : "#4A6E20"
            }
          />
        </svg>
      ))}

      {/* 6. Fluttering Butterflies */}
      {butterflies.map((b) => (
        <div
          key={`bf-${b.id}`}
          className="absolute"
          style={{
            left: `${b.startX}%`,
            top: `${b.startY}%`,
            animation: `butterfly-path ${practiceMode ? b.duration * 1.8 : b.duration}s ease-in-out infinite alternate`,
            animationDelay: `${b.delay}s`,
            transform: `scale(${b.scale})`,
          }}
        >
          {/* Animated butterfly SVG wings */}
          <svg
            className="w-8 h-8 opacity-60"
            viewBox="0 0 50 50"
            xmlns="http://www.w3.org/2000/svg"
          >
            <style>
              {`
                @keyframes flap-wings {
                  0%, 100% { transform: scaleX(1); }
                  50% { transform: scaleX(0.1); }
                }
                .wing-l {
                  transform-origin: 25px 25px;
                  animation: flap-wings 0.35s ease-in-out infinite;
                }
                .wing-r {
                  transform-origin: 25px 25px;
                  animation: flap-wings 0.35s ease-in-out infinite;
                }
              `}
            </style>
            <g>
              {/* Left Wing */}
              <path
                className="wing-l"
                d="M25 25 C15 10 5 15 5 25 C5 32 15 35 25 25 Z"
                fill="#f59e0b"
                opacity="0.85"
              />
              {/* Right Wing */}
              <path
                className="wing-r"
                d="M25 25 C35 10 45 15 45 25 C45 32 35 35 25 25 Z"
                fill="#f59e0b"
                opacity="0.85"
              />
              {/* Body */}
              <rect x="24" y="15" width="2" height="20" rx="1" fill="#2D1A12" />
              {/* Antennae */}
              <path d="M24 15 Q22 10 18 12" stroke="#2D1A12" strokeWidth="1" fill="none" />
              <path d="M26 15 Q28 10 32 12" stroke="#2D1A12" strokeWidth="1" fill="none" />
            </g>
          </svg>
        </div>
      ))}

      {/* Dynamic Keyframes added style tag */}
      <style>{`
        @keyframes float-bokeh {
          0% { transform: translateY(0px) translateX(0px) scale(1); }
          50% { transform: translateY(-20px) translateX(15px) scale(1.1); }
          100% { transform: translateY(-40px) translateX(-10px) scale(0.9); }
        }
        @keyframes fall-leaves {
          0% {
            transform: translateY(-50px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% {
            transform: translateY(110vh) translateX(100px) rotate(720deg);
            opacity: 0;
          }
        }
        @keyframes butterfly-path {
          0% { transform: translate(0px, 0px) rotate(0deg); }
          25% { transform: translate(40px, -30px) rotate(15deg); }
          50% { transform: translate(10px, -60px) rotate(-10deg); }
          75% { transform: translate(-30px, -20px) rotate(20deg); }
          100% { transform: translate(0px, 0px) rotate(0deg); }
        }
      `}</style>
    </div>
  );
}
