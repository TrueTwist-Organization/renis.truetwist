import React, { useMemo, useState, useEffect, useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CardStack } from './ui/CardStack';
import { AnimatedHeading } from './ui/AnimatedHeading';
import { FloatingPaths } from './ui/FloatingPaths';
import { CircularTestimonialsDemo } from './ui/CircularTestimonialsDemo';
import { InsightsDialogGrid } from './ui/insights-dialog-grid';
import { ThreeDText } from './ui/ThreeDText';
import { cn } from '../lib/utils';
import priyankaImg from '../assets/priyanka.jpg';

import oceanWavesHorizon from '../assets/ocean_waves_horizon.png';

const serviceThemes = [
  {
    primary: '#0ea5e9', // Sky Blue
    glowBg: 'rgba(14, 165, 233, 0.15)',
    glowBlob: 'rgba(14, 165, 233, 0.2)',
    badgeBg: 'rgba(14, 165, 233, 0.1)',
    badgeText: 'text-sky-400',
    borderHover: 'rgba(14, 165, 233, 0.3)',
    canvasColors: ['rgba(14, 165, 233, 0.4)', 'rgba(99, 102, 241, 0.4)'],
    iconBg: 'rgba(14, 165, 233, 0.1)',
    iconColor: 'text-sky-400',
    borderStyle: 'hover:border-sky-500/30',
    primaryMuted: 'rgba(14, 165, 233, 0.4)',
    primaryDoubleMuted: 'rgba(14, 165, 233, 0.1)'
  },
  {
    primary: '#d946ef', // Fuchsia
    glowBg: 'rgba(217, 70, 239, 0.15)',
    glowBlob: 'rgba(217, 70, 239, 0.2)',
    badgeBg: 'rgba(217, 70, 239, 0.1)',
    badgeText: 'text-fuchsia-400',
    borderHover: 'rgba(217, 70, 239, 0.3)',
    canvasColors: ['rgba(217, 70, 239, 0.4)', 'rgba(139, 92, 246, 0.4)'],
    iconBg: 'rgba(217, 70, 239, 0.1)',
    iconColor: 'text-fuchsia-400',
    borderStyle: 'hover:border-fuchsia-500/30',
    primaryMuted: 'rgba(217, 70, 239, 0.4)',
    primaryDoubleMuted: 'rgba(217, 70, 239, 0.1)'
  },
  {
    primary: '#f59e0b', // Amber
    glowBg: 'rgba(245, 158, 11, 0.15)',
    glowBlob: 'rgba(245, 158, 11, 0.2)',
    badgeBg: 'rgba(245, 158, 11, 0.1)',
    badgeText: 'text-amber-400',
    borderHover: 'rgba(245, 158, 11, 0.3)',
    canvasColors: ['rgba(245, 158, 11, 0.4)', 'rgba(249, 115, 22, 0.4)'],
    iconBg: 'rgba(245, 158, 11, 0.1)',
    iconColor: 'text-amber-400',
    borderStyle: 'hover:border-amber-500/30',
    primaryMuted: 'rgba(245, 158, 11, 0.4)',
    primaryDoubleMuted: 'rgba(245, 158, 11, 0.1)'
  },
  {
    primary: '#f43f5e', // Rose
    glowBg: 'rgba(244, 63, 94, 0.15)',
    glowBlob: 'rgba(244, 63, 94, 0.2)',
    badgeBg: 'rgba(244, 63, 94, 0.1)',
    badgeText: 'text-rose-400',
    borderHover: 'rgba(244, 63, 94, 0.3)',
    canvasColors: ['rgba(244, 63, 94, 0.4)', 'rgba(236, 72, 153, 0.4)'],
    iconBg: 'rgba(244, 63, 94, 0.1)',
    iconColor: 'text-rose-400',
    borderStyle: 'hover:border-rose-500/30',
    primaryMuted: 'rgba(244, 63, 94, 0.4)',
    primaryDoubleMuted: 'rgba(244, 63, 94, 0.1)'
  },
  {
    primary: '#10b981', // Emerald
    glowBg: 'rgba(16, 185, 129, 0.15)',
    glowBlob: 'rgba(16, 185, 129, 0.2)',
    badgeBg: 'rgba(16, 185, 129, 0.1)',
    badgeText: 'text-emerald-400',
    borderHover: 'rgba(16, 185, 129, 0.3)',
    canvasColors: ['rgba(16, 185, 129, 0.4)', 'rgba(20, 184, 166, 0.4)'],
    iconBg: 'rgba(16, 185, 129, 0.1)',
    iconColor: 'text-emerald-400',
    borderStyle: 'hover:border-emerald-500/30',
    primaryMuted: 'rgba(16, 185, 129, 0.4)',
    primaryDoubleMuted: 'rgba(16, 185, 129, 0.1)'
  }
];

export const WaterWaveCanvas = ({ canvasColors }) => {
  const canvasRef = useRef(null);
  const colorsRef = useRef(canvasColors);

  useEffect(() => {
    colorsRef.current = canvasColors || ['rgba(14, 165, 233, 0.4)', 'rgba(129, 140, 248, 0.4)'];
  }, [canvasColors]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = canvas.width = canvas.parentElement ? canvas.parentElement.offsetWidth : window.innerWidth;
    let height = canvas.height = canvas.parentElement ? canvas.parentElement.offsetHeight : window.innerHeight * 2;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight * 2;
    };

    window.addEventListener('resize', handleResize);

    // Mouse coordinates tracker
    const mouse = { x: -1000, y: -1000, radius: 180 };
    const handleMouseMove = (e) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    // Initialize neural nodes
    const nodeCount = 120; // richer texture
    // const nodeCount = 80; // original value
    const nodes = [];

    for (let i = 0; i < nodeCount; i++) {
      const colorIndex = Math.floor(Math.random() * 2);
      const initialColorStr = colorsRef.current[colorIndex] || colorsRef.current[0];
      const match = initialColorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      const r = match ? parseInt(match[1]) : 14;
      const g = match ? parseInt(match[2]) : 165;
      const b = match ? parseInt(match[3]) : 233;

      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.2,
        colorIndex: colorIndex,
        r: r,
        g: g,
        b: b
      });
    }

    const animate = () => {
      // Clear canvas with ocean gradient background
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#001d3d'); // deep navy
      grad.addColorStop(1, '#0a0518'); // dark base
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw connection lines first
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            const alpha = (1 - dist / 110) * 0.12; // softer lines
            ctx.strokeStyle = `rgba(${Math.round(n1.r)}, ${Math.round(n1.g)}, ${Math.round(n1.b)}, ${alpha})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }

        // Connect nodes to mouse cursor if close
        if (mouse.x > -1000 && mouse.y > -1000) {
          const dx = n1.x - mouse.x;
          const dy = n1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(mouse.x, mouse.y);
            const alpha = (1 - dist / mouse.radius) * 0.2;
            ctx.strokeStyle = `rgba(${Math.round(n1.r)}, ${Math.round(n1.g)}, ${Math.round(n1.b)}, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Update and draw nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Wrap around boundaries
        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;

        // Mouse physics interaction (nudge slightly)
        if (mouse.x > -1000 && mouse.y > -1000) {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            node.x += (dx / dist) * force * 1.5;
            node.y += (dy / dist) * force * 1.5;
          }
        }

        // Smoothly interpolate node colors towards active target colors
        const targetColors = colorsRef.current;
        const targetColorStr = targetColors[node.colorIndex] || targetColors[0] || 'rgba(14, 165, 233, 0.4)';
        const match = targetColorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (match) {
          const tr = parseInt(match[1]);
          const tg = parseInt(match[2]);
          const tb = parseInt(match[3]);

          node.r += (tr - node.r) * 0.05;
          node.g += (tg - node.g) * 0.05;
          node.b += (tb - node.b) * 0.05;
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.round(node.r)}, ${Math.round(node.g)}, ${Math.round(node.b)}, 0.4)`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
};

const UnderwaterParticles = () => {
  const particles = useMemo(() => Array.from({ length: 40 }).map(() => ({
    x: 0,
    y: 0,
    size: 2,
    duration: 20,
    delay: 0,
    opacity: 0.2
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-[#94E6FB] rounded-full mix-blend-screen"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px rgba(148, 230, 251, 0.6)`
          }}
          animate={{
            y: ['0vh', '-120vh'],
            x: ['0vw', `${Math.random() * 10 - 5}vw`]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
};

const RainParticles = () => {
  const particles = useMemo(() => Array.from({ length: 150 }).map(() => ({
    x: Math.random() * 100,
    duration: Math.random() * 0.4 + 0.4,
    delay: Math.random() * 2,
    opacity: Math.random() * 0.3 + 0.1,
    height: Math.random() * 30 + 15,
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-gradient-to-b from-transparent to-[#94E6FB] mix-blend-screen"
          style={{
            left: `${p.x}%`,
            top: `-20%`,
            width: '2px',
            height: `${p.height}px`,
            opacity: p.opacity,
          }}
          animate={{
            y: ['0vh', '140vh'],
            x: ['0vw', '-10vw']
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
};

function ServicesSection({ navigate, serviceCardItems, inTvScreen }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relativeX = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const relativeY = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));

    mouseX.set(-relativeX * 45);
    mouseY.set(-relativeY * 35);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeCard = serviceCardItems[activeIndex] || serviceCardItems[0];
  const activeTheme = serviceThemes[activeIndex % serviceThemes.length] || serviceThemes[0];
  const tv = inTvScreen ? ' home-tv-section services-summary' : ' services-summary';

  return (
    <section
      className={`relative w-full pt-40 pb-16 md:pt-72 lg:pt-[280px] md:pb-32 min-h-[50vh] md:min-h-screen overflow-hidden${tv} transition-colors duration-1000`}
      style={{ backgroundColor: '#0a0518' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <style>{`
        #service-card-${activeIndex}:hover .theme-icon-box {
          background-color: ${activeTheme.primary} !important;
          color: #ffffff !important;
          border-color: ${activeTheme.primary} !important;
        }
        #service-card-${activeIndex}:hover .theme-arrow-box {
          background-color: ${activeTheme.primary} !important;
          color: #ffffff !important;
          border-color: ${activeTheme.primary} !important;
        }
      `}</style>

      {/* Dynamic Ambient Background Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${activeTheme.glowBg} 0%, transparent 60%)`,
          opacity: 0.35
        }}
      />

      <WaterWaveCanvas canvasColors={activeTheme.canvasColors} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20">
          <div className="font-bold tracking-[0.2em] uppercase drop-shadow-md text-sm mb-3 md:mb-4 transition-colors duration-500" style={{ color: activeTheme.primary }}>The Deep Dive</div>
          <h2 className="text-3xl md:text-6xl font-extrabold text-white tracking-tighter drop-shadow-2xl leading-tight" style={{ color: '#ffffff' }}>
            Our Specialized Services
          </h2>
        </div>

        {/* Service Selector pills (Impressive glowing glass design placed directly below title) */}
        <div className="w-full max-w-4xl mx-auto mb-8 md:mb-16 overflow-hidden md:overflow-visible mask-image-horizontal">
          <div className="flex md:flex-wrap flex-nowrap md:justify-center gap-2.5 px-4 pb-3 md:pb-0 mobile-marquee w-max md:w-auto">
            {[...serviceCardItems, ...serviceCardItems].map((card, idx) => {
              const realIdx = idx % serviceCardItems.length;
              const isDuplicate = idx >= serviceCardItems.length;
              const cardTheme = serviceThemes[realIdx % serviceThemes.length] || serviceThemes[0];
              const isActive = activeIndex === realIdx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(realIdx)}
                  className={`flex items-center gap-2 px-3.5 py-2 md:px-4 md:py-2.5 rounded-full font-bold text-[11px] sm:text-[12px] md:text-[13px] tracking-wider uppercase transition-all duration-500 border whitespace-nowrap group/btn ${isDuplicate ? 'md:hidden' : ''} ${isActive
                      ? 'text-[#ffffff] scale-105 font-extrabold shadow-lg'
                      : 'bg-[#ffffff]/[0.02] text-slate-300 border-[#ffffff]/10 hover:bg-[#ffffff]/[0.08] hover:border-[#ffffff]/20 hover:text-[#ffffff] hover:-translate-y-0.5'
                    }`}
                  style={isActive ? {
                    backgroundColor: cardTheme.primary,
                    borderColor: cardTheme.primary,
                    color: '#ffffff',
                    boxShadow: `0 10px 20px -5px ${cardTheme.primaryMuted}, 0 0 15px ${cardTheme.primaryMuted}`
                  } : {}}
                >
                  <span
                    className={`transition-transform duration-500 ${isActive ? 'scale-110 rotate-12' : 'opacity-70 group-hover/btn:opacity-100 group-hover/btn:scale-110 group-hover/btn:rotate-6'}`}
                    style={{ color: isActive ? '#ffffff' : cardTheme.primary }}
                  >
                    {React.cloneElement(card.icon, { size: 16 })}
                  </span>
                  <span style={{ color: isActive ? '#ffffff' : 'inherit' }} className={isActive ? "text-white drop-shadow-md" : ""}>{card.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* The Single Active Card */}
        <div className="w-full flex justify-center px-4 md:px-0">
          <motion.div
            key={activeIndex}
            id={`service-card-${activeIndex}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
              y: -8,
              scale: 1.02,
              rotateX: 0.5,
              rotateY: 0.5,
              borderColor: activeTheme.primary
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 22
            }}
            className="w-full bg-[#0B1120] border border-white/10 rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-5 md:gap-16 relative overflow-hidden group cursor-pointer shadow-2xl transition-all duration-500"
            style={{
              transformStyle: "preserve-3d",
              transform: `perspective(1000px) rotateX(${smoothY}deg) rotateY(${smoothX}deg)`,
              borderColor: 'rgba(255, 255, 255, 0.1)'
            }}
            onClick={() => navigate(activeCard.href)}
          >
            <div
              className="absolute inset-0 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                backgroundImage: `linear-gradient(to top right, ${activeTheme.primaryDoubleMuted}, transparent)`
              }}
            />

            {/* 3D floating visual decoration with organic blob curves */}
            <div className="w-full sm:w-4/5 md:w-2/5 aspect-video md:aspect-[4/3] max-w-md md:max-w-none relative group-hover:scale-[1.02] transition-transform duration-500 flex items-center justify-center">
              {/* Outer Layered Blob Backdrop */}
              <div
                className="absolute inset-0 shadow-2xl transition-all duration-700 group-hover:rotate-6 scale-[1.04] blur-sm"
                style={{
                  borderRadius: '40% 60% 70% 30% / 50% 40% 60% 50%',
                  backgroundColor: activeTheme.glowBlob,
                  boxShadow: `0 20px 40px -10px ${activeTheme.primaryMuted}`
                }}
              />
              {/* Main Image Blob */}
              <div
                className="w-full h-full overflow-hidden relative border border-white/10 shadow-lg"
                style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
              >
                <img src={activeCard.imageSrc} alt={activeCard.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between h-full relative z-10 w-full">
              <div>
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <div
                    className="w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110 theme-icon-box"
                    style={{
                      backgroundColor: activeTheme.badgeBg,
                      color: activeTheme.primary,
                      borderColor: activeTheme.primaryMuted,
                    }}
                  >
                    {React.cloneElement(activeCard.icon, { size: 20 })}
                  </div>
                  <span
                    className="text-[0.65rem] md:text-[0.7rem] uppercase tracking-[0.2em] font-extrabold px-3 py-1.5 rounded-full border transition-colors duration-500"
                    style={{
                      backgroundColor: activeTheme.badgeBg,
                      color: activeTheme.primary,
                      borderColor: activeTheme.primaryMuted
                    }}
                  >
                    Service 0{activeIndex + 1}
                  </span>
                </div>
                <h3 className="text-xl md:text-3xl font-extrabold text-white tracking-tight mb-2 md:mb-4 transition-colors sr-skip">
                  {activeCard.title}
                </h3>
                <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed font-normal mb-4 md:mb-6 sr-skip">
                  {activeCard.description}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap gap-4 items-center justify-between border-t border-white/10 pt-4 md:pt-6">
                <div className="flex gap-2">
                  <span className="text-[0.65rem] md:text-[0.7rem] font-bold text-white bg-white/10 px-3 py-1.5 rounded-md border border-white/20 shadow-sm" style={{ color: '#ffffff' }}>Enterprise Ready</span>
                  <span className="text-[0.65rem] md:text-[0.7rem] font-bold text-white bg-white/10 px-3 py-1.5 rounded-md border border-white/20 shadow-sm" style={{ color: '#ffffff' }}>SLA Guaranteed</span>
                </div>
                <div
                  className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 transition-colors border border-white/10 theme-arrow-box"
                >
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function TeamSection({ inTvScreen, teamImage }) {
  const tv = inTvScreen ? ' home-tv-section home-tv-section--plain' : '';
  const headingClass = 'text-4xl md:text-6xl font-bold text-white tracking-tight';
  return (
    <section className={`home-team py-20 overflow-hidden relative${tv}`}>
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>
      <div className="container relative z-10">
        <div className="text-center mb-16">
          <AnimatedHeading
            text="Meet the Innovators"
            highlightText="Innovators"
            className={headingClass}
          />
        </div>
        <div className="home-team-featured">
          <motion.div
            className="home-team-copy"
            initial={inTvScreen ? { opacity: 0, x: -20 } : { opacity: 0, x: -24 }}
            animate={inTvScreen ? { opacity: 1, x: 0 } : undefined}
            whileInView={inTvScreen ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-4xl md:text-6xl font-black tracking-tight text-slate-800 mb-8 sr-skip text-center max-w-4xl mx-auto leading-tight">
              Where <span className="italic font-semibold text-slate-500">ideas</span> meet their <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">true twist</span>.
            </p>
            <Link to="/team" className="btn-outline home-team-cta-outline sr-skip">
              Learn More <ArrowRight size={18} aria-hidden />
            </Link>
          </motion.div>
          <motion.div
            className="home-team-art group/team-art relative"
            initial={inTvScreen ? { opacity: 0, x: 20 } : { opacity: 0, x: 24 }}
            animate={inTvScreen ? { opacity: 1, x: 0 } : undefined}
            whileInView={inTvScreen ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: inTvScreen ? 0.1 : 0.08 }}
            aria-hidden
          >
            <div className="home-team-art__glow" />
            <img src={teamImage} alt="3D Innovators Team" className="home-team-art__image" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const defaultMembers = [
  {
    name: "Rohan Sharma",
    role: "CEO & Founder",
    imageSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2000&auto=format&fit=crop",
    themeColor: "bg-[#F9D4D5]"
  },
  {
    name: "Krishna Joshi",
    role: "CTO",
    imageSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop",
    themeColor: "bg-[#D4EBF9]"
  },
  {
    name: "Vikram Thakor",
    role: "Head of AI",
    imageSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop",
    themeColor: "bg-[#FDF9D4]"
  },
  {
    name: "Priyanka Singh",
    role: "Design Director",
    imageSrc: priyankaImg,
    themeColor: "bg-[#E5F9D4]"
  }
];

export const TeamShowcase = React.forwardRef(
  (
    {
      title = "THE MAGIC DEVS YOU'VE BEEN SEARCHING FOR",
      description = "Why wasting time on so many different platforms for searching, interviewing and find out that it’s not a good fit? We do all of these for you. No more back and forth. Get matched today.",
      buttonText = "FIND YOUR DEVELOPER",
      members,
      className,
      ...props
    },
    ref
  ) => {
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.2,
        },
      },
    };

    const cardVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          type: "spring",
          stiffness: 100,
          damping: 10,
        },
      },
    };

    const displayMembers = members || defaultMembers;

    return (
      <section
        ref={ref}
        className={cn("w-full bg-[#0a0a0b] text-white py-16 px-4 md:px-8", className)}
        {...props}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Header Section */}
          <div className="max-w-xl mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 sr-skip">
              {title}
            </h1>
            <p className="text-stone-400 mb-8 sr-skip">{description}</p>
            <Link to="/contact" className="btn-primary large inline-block sr-skip">
              {buttonText}
            </Link>
          </div>

          {/* Members Showcase Section */}
          <motion.div
            className="w-full flex justify-center items-end -space-x-8 md:space-x-4 px-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <AnimatePresence>
              {displayMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  className="w-full max-w-[200px] md:max-w-[250px]"
                  variants={cardVariants}
                  whileHover={{ y: -10, scale: 1.05, zIndex: 40 }}
                  style={{ zIndex: displayMembers.length - index }}
                >
                  <div
                    className={cn(
                      "relative pt-8 pb-4 px-4 rounded-t-[50%] h-[280px] md:h-[350px] flex flex-col items-center justify-between text-center overflow-hidden",
                      member.themeColor
                    )}
                  >
                    <div className="text-black">
                      <h3 className="font-bold text-sm md:text-base sr-skip">{member.name}</h3>
                      <p className="text-xs md:text-sm opacity-80 sr-skip">{member.role}</p>
                    </div>
                    <img
                      src={member.imageSrc}
                      alt={member.name}
                      className="absolute bottom-0 left-0 w-full h-auto object-cover object-bottom"
                      style={{ maxHeight: "85%" }}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    );
  }
);

TeamShowcase.displayName = "TeamShowcase";



const scrollTestimonials = [
  {
    text: "This ERP revolutionized our operations, streamlining finance and inventory. The cloud-based platform keeps us productive, even remotely.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Briana Patton",
    role: "Operations Manager",
  },
  {
    text: "Implementing this ERP was smooth and quick. The customizable, user-friendly interface made team training effortless.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Bilal Ahmed",
    role: "IT Manager",
  },
  {
    text: "The support team is exceptional, guiding us through setup and providing ongoing assistance, ensuring our satisfaction.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Saman Malik",
    role: "Customer Support Lead",
  },
  {
    text: "This ERP's seamless integration enhanced our business operations and efficiency. Highly recommend for its intuitive interface.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Omar Raza",
    role: "CEO",
  },
  {
    text: "Its robust features and quick support have transformed our workflow, making us significantly more efficient.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Zainab Hussain",
    role: "Project Manager",
  },
  {
    text: "The smooth implementation exceeded expectations. It streamlined processes, improving overall business performance.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Aliza Khan",
    role: "Business Analyst",
  },
  {
    text: "Our business functions improved with a user-friendly design and positive customer feedback.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Farhan Siddiqui",
    role: "Marketing Director",
  },
  {
    text: "They delivered a solution that exceeded expectations, understanding our needs and enhancing our operations.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Sana Sheikh",
    role: "Sales Manager",
  },
  {
    text: "Using this ERP, our online presence and conversions significantly improved, boosting business performance.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Hassan Ali",
    role: "E-commerce Manager",
  },
];

const firstCol = scrollTestimonials.slice(0, 3);
const secondCol = scrollTestimonials.slice(3, 6);
const thirdCol = scrollTestimonials.slice(6, 9);

const TestimonialsColumn = ({ className, testimonials, duration = 10 }) => {
  return (
    <div className={className}>
      <motion.ul
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent transition-colors duration-300 list-none m-0 p-0"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {testimonials.map(({ text, image, name, role }, i) => (
                <motion.li
                  key={`${index}-${i}`}
                  aria-hidden={index === 1 ? "true" : "false"}
                  tabIndex={index === 1 ? -1 : 0}
                  whileHover={{
                    scale: 1.03,
                    y: -8,
                    boxShadow: "0 0 30px rgba(236, 72, 153, 0.25), 0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                    borderColor: "rgba(236, 72, 153, 0.4)",
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                  className="p-8 rounded-3xl border border-white/10 shadow-xl max-w-xs w-full bg-[#0B1120] transition-all duration-300 cursor-default select-none group focus:outline-none"
                >
                  <blockquote className="m-0 p-0">
                    <p
                      style={{ color: '#e2e8f0', fontSize: '1.05rem', fontWeight: 600 }}
                      className="leading-relaxed m-0 transition-colors duration-300 sr-skip"
                    >
                      {text}
                    </p>
                    <footer className="flex items-center gap-3 mt-6">
                      <img
                        width={40}
                        height={40}
                        src={image}
                        alt={`Avatar of ${name}`}
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-pink-400 transition-all duration-300 ease-in-out"
                      />
                      <div className="flex flex-col">
                        <cite
                          style={{ color: '#ffffff', fontWeight: 700 }}
                          className="not-italic tracking-tight leading-5 transition-colors duration-300 sr-skip text-base"
                        >
                          {name}
                        </cite>
                      </div>
                    </footer>
                  </blockquote>
                </motion.li>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.ul>
    </div>
  );
};

function InsightsSection({ inTvScreen }) {
  const tv = inTvScreen ? ' home-tv-section' : '';
  return (
    <section
      id={inTvScreen ? undefined : 'insights'}
      className={`relative overflow-hidden py-24 bg-[#0a0a0b]${tv}`}
    >
      <OceanFishCanvas startColor="#0a0a0b" middleColor="#13131a" endColor="#0a0a0b" />
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          opacity: { duration: 0.8 }
        }}
        className="container px-4 z-10 mx-auto"
      >
        <div className="flex flex-col items-center justify-center max-w-4xl mx-auto mb-16">
          <div className="flex justify-center">
            <div
              style={{
                color: '#ec4899',
                borderColor: 'rgba(236, 72, 153, 0.3)',
                backgroundColor: 'rgba(236, 72, 153, 0.08)',
                fontFamily: '"Syne", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.15em'
              }}
              className="border py-1.5 px-5 rounded-full text-xs uppercase transition-colors sr-skip"
            >
              Testimonials
            </div>
          </div>

          <h2
            style={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 800,
              letterSpacing: '0.02em',
              color: '#ffffff',
              lineHeight: 1.3,
              whiteSpace: 'nowrap'
            }}
            className="text-[6.5vw] sm:text-4xl md:text-5xl lg:text-6xl mt-6 text-center transition-colors sr-skip"
          >
            What our <span style={{ background: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent', display: 'inline-block' }}>users say</span>
          </h2>
          <p
            style={{
              color: '#ffffff',
              fontFamily: '"Outfit", sans-serif',
              fontWeight: 500,
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
            className="text-center mt-5 text-lg leading-relaxed max-w-sm transition-colors sr-skip"
          >
            Discover how thousands of teams streamline their operations with our platform.
          </p>
        </div>

        <div
          className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[640px] overflow-hidden"
          role="region"
          aria-label="Scrolling Testimonials"
        >
          <TestimonialsColumn testimonials={firstCol} duration={15} />
          <TestimonialsColumn testimonials={secondCol} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdCol} className="hidden lg:block" duration={17} />
        </div>
      </motion.div>
    </section>
  );
} export const OceanFishCanvas = ({ startColor = '#3a92e4', middleColor = '#75b4f0', endColor = '#c5e3fa' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = canvas.width = canvas.parentElement ? canvas.parentElement.offsetWidth : window.innerWidth;
    let height = canvas.height = canvas.parentElement ? canvas.parentElement.offsetHeight : window.innerHeight;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Procedural Clouds across the entire screen
    const cloudCount = 18;
    const clouds = [];
    for (let i = 0; i < cloudCount; i++) {
      const scale = Math.random() * 0.9 + 0.5; // various sizes
      const puffCount = Math.floor(Math.random() * 5) + 6; // 6 to 10 puffs per cloud for organic shapes
      const puffs = [];
      for (let j = 0; j < puffCount; j++) {
        puffs.push({
          ox: (Math.random() - 0.5) * 110 * scale,
          oy: (Math.random() - 0.5) * 35 * scale,
          r: (Math.random() * 30 + 20) * scale
        });
      }

      // Beautiful natural daytime volumetric white clouds
      clouds.push({
        x: Math.random() * width,
        y: Math.random() * height, // Distributed across full height of the section!
        speed: (Math.random() * 0.12 + 0.04) * (scale > 0.8 ? 0.75 : 1.35), // larger clouds move slower (depth effect)
        puffs: puffs,
        opacity: Math.random() * 0.22 + 0.18, // more natural volumetric look against bright sky
        color1: 'rgba(255, 255, 255, 0.98)', // Pure white highlights
        color2: 'rgba(240, 246, 252, 0.45)'  // Soft blue/gray volume shadow
      });
    }

    let time = 0;
    const animate = () => {
      time++;

      // 1. Draw Gorgeous Natural Daytime Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, startColor);
      skyGrad.addColorStop(0.5, middleColor);
      skyGrad.addColorStop(1, endColor);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw animated glowing clouds
      ctx.save();
      clouds.forEach(c => {
        // Float clouds slowly to the right
        c.x += c.speed;
        if (c.x > width + 220) {
          c.x = -220;
          c.y = Math.random() * height; // Re-randomize height on loop for variety
        }

        ctx.globalAlpha = c.opacity;
        c.puffs.forEach(p => {
          // Slow organic evolving puff breathing animation using sine wave
          const breathe = Math.sin(time * 0.005 + p.ox) * 3;
          const currentRadius = Math.max(5, p.r + breathe);

          const puffGrad = ctx.createRadialGradient(
            c.x + p.ox, c.y + p.oy, 0,
            c.x + p.ox, c.y + p.oy, currentRadius
          );
          puffGrad.addColorStop(0, c.color1);
          puffGrad.addColorStop(0.5, c.color2);
          puffGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.fillStyle = puffGrad;
          ctx.beginPath();
          ctx.arc(c.x + p.ox, c.y + p.oy, currentRadius, 0, Math.PI * 2);
          ctx.fill();
        });
      });
      ctx.restore();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

const ConnectingArrows = () => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-0 opacity-60" style={{ filter: 'drop-shadow(0 0 8px rgba(168,85,247,0.6))' }}>
    <style>{`
      @keyframes dash-flow {
        from { stroke-dashoffset: 24; }
        to { stroke-dashoffset: 0; }
      }
      .arrow-path {
        animation: dash-flow 1s linear infinite;
      }
    `}</style>
    <defs>
      <linearGradient id="grad-left" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="rgba(168,85,247,0)" />
      </linearGradient>
      <linearGradient id="grad-right" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="rgba(168,85,247,0)" />
      </linearGradient>
    </defs>
    <g fill="none" strokeWidth="2.5" strokeDasharray="6,6" vectorEffect="non-scaling-stroke" className="arrow-path">
      <path d="M 50 50 Q 40 18 33 18" stroke="url(#grad-left)" />
      <path d="M 50 50 L 33 50" stroke="url(#grad-left)" />
      <path d="M 50 50 Q 40 82 33 82" stroke="url(#grad-left)" />
      <path d="M 50 50 Q 60 18 67 18" stroke="url(#grad-right)" />
      <path d="M 50 50 L 67 50" stroke="url(#grad-right)" />
      <path d="M 50 50 Q 60 82 67 82" stroke="url(#grad-right)" />
    </g>
  </svg>
);

function MarketCtaSection({ inTvScreen, roboticHand }) {
  const tv = inTvScreen ? ' home-tv-section' : '';
  return (
    <section className={`home-market-cta${tv} relative overflow-hidden bg-[#0a0a0b]`}>
      <OceanFishCanvas startColor="#0a0a0b" middleColor="#1e1b4b" endColor="#0a0a0b" />
      <div className="container relative z-10 max-w-5xl mx-auto px-4 text-center mb-10 md:mb-16">
        <div className="flex justify-center mb-4">
          <div
            style={{
              color: '#ec4899',
              borderColor: 'rgba(236, 72, 153, 0.3)',
              backgroundColor: 'rgba(236, 72, 153, 0.08)',
              fontFamily: '"Syne", sans-serif',
              fontWeight: 700,
              letterSpacing: '0.15em'
            }}
            className="border py-1.5 px-5 rounded-full text-xs uppercase transition-colors sr-skip"
          >
            Future Ready
          </div>
        </div>
        <h2
          style={{
            fontFamily: '"Syne", sans-serif',
            fontWeight: 800,
            letterSpacing: '0.02em',
            color: '#ffffff',
            lineHeight: 1.3
          }}
          className="text-4xl md:text-5xl lg:text-6xl mt-2 text-center transition-colors sr-skip"
        >
          How are <span style={{ background: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent', display: 'inline-block' }}>AI-empowered systems</span> shaping tomorrow's markets?
        </h2>
      </div>
      <div className="container relative z-10 max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 w-full relative">
          
          <ConnectingArrows />

          {/* Left Cards */}
          <div className="flex flex-col gap-5 w-full lg:w-1/3 order-2 lg:order-1 relative z-10">
            {[
              'Intelligent automation across sales, support, and operations',
              'Smarter decision-making with live analytics and forecasting',
              'Elastic cloud foundations with observability built in',
            ].map((line) => (
              <div key={line} className="home-market-checklist-card">
                <CheckCircle2 size={24} className="home-market-check-icon" strokeWidth={2.5} aria-hidden />
                <span>{line}</span>
              </div>
            ))}
          </div>

          {/* Center Image */}
          <div className="w-full lg:w-1/3 order-1 lg:order-2 flex justify-center relative z-10">
            <div className="home-market-cta-visual w-full max-w-md rounded-[32px] overflow-hidden border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8),0_0_60px_rgba(139,92,246,0.15)] relative min-h-[360px]" aria-hidden>
              <div className="home-market-cta-visual-glow" />
              <div
                className="home-market-cta-visual-img"
                style={{ backgroundImage: `url(${roboticHand})` }}
              />
            </div>
          </div>

          {/* Right Cards */}
          <div className="flex flex-col gap-5 w-full lg:w-1/3 order-3 lg:order-3 relative z-10">
            {[
              'Customer experiences that feel personal at enterprise scale',
              'Security, privacy, and compliance without slowing releases',
              'Partners who iterate with you after go-live',
            ].map((line) => (
              <div key={line} className="home-market-checklist-card">
                <CheckCircle2 size={24} className="home-market-check-icon" strokeWidth={2.5} aria-hidden />
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-center mt-12 order-4 relative z-20">
          <Link to="/contact" className="btn-primary large inline-flex items-center justify-center gap-3 group px-8 py-4 text-lg rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] text-white hover:text-white transition-all duration-300">
            <span className="font-extrabold tracking-wide text-white group-hover:text-white">Start Your Project Today</span> <ArrowRight size={24} className="group-hover:translate-x-1.5 transition-transform duration-300 text-white" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Sections scroll inside the TV screen (single instance — hidden on page until sequence ends). */
export function HomeTvScreenSections(props) {
  return (
    <div className="home-tv-slides">
      <div className="home-tv-slide" data-tv-slide="services">
        <ServicesSection {...props} inTvScreen />
      </div>
      <div className="home-tv-slide" data-tv-slide="team">
        <TeamSection {...props} inTvScreen />
      </div>
      <div className="home-tv-slide" data-tv-slide="insights">
        <InsightsSection {...props} inTvScreen />
      </div>
      <div className="home-tv-slide" data-tv-slide="cta">
        <MarketCtaSection {...props} inTvScreen />
      </div>
    </div>
  );
}

export function HomePageSections(props) {
  return (
    <>
      <ServicesSection {...props} />
      <TeamSection {...props} />
      <InsightsSection {...props} />
      <MarketCtaSection {...props} />
    </>
  );
}
