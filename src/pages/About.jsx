import React, { useEffect, useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Award, Zap, Cpu, Globe, Sparkles } from 'lucide-react';
import './About.css';

// Helper for character-by-character animation
const CharStagger = ({ text, delay = 0 }) => {
  const characters = text.split("");
  return (
    <span className="flex flex-wrap">
      {characters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: delay + (i * 0.04),
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

// Helper for word-by-word reveal
const WordReveal = ({ text, delay = 0 }) => {
  const words = text.split(" ");
  return (
    <span className="flex flex-wrap">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: delay + (i * 0.05),
            ease: [0.16, 1, 0.3, 1]
          }}
          className="mr-1"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');
  useEffect(() => {
    // Add Playfair Display font dynamically
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const titleControls = useAnimation();
  const [titleRef, titleInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (titleInView) {
      titleControls.start("visible");
    }
  }, [titleControls, titleInView]);

  const headingVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero__glow" />
        <div className="container relative z-10" ref={titleRef}>
          {/* WHO WE ARE Label */}
          <motion.span 
            className="about-label"
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            WHO WE ARE
          </motion.span>

          {/* Main Heading */}
          <div className="overflow-hidden mb-2">
            <motion.h1 
              className="about-heading"
              variants={headingVariants}
              initial="hidden"
              animate={titleInView ? "visible" : "hidden"}
              transition={{ delay: 0.3 }}
            >
              About <span className="orange">
                TRUE TWIST
                <motion.div 
                  className="underline"
                  initial={{ scaleX: 0 }}
                  animate={titleInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 1.2, ease: "easeInOut" }}
                />
              </span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p 
            className="about-subtitle"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Empowering businesses through innovative software and web development.
          </motion.p>
        </div>
      </section>

      {/* Cards Section */}
      <section className="mission-vision">
        <div className="container">
          <div className="cosmic-mv-container">
            {/* Left Side: Dial */}
            <div className="cosmic-dial-wrapper">
              {/* Spinning Orbits SVG */}
              <svg className="absolute w-[280px] h-[280px] opacity-40 animate-[spin_35s_linear_infinite]" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" stroke="rgba(167, 139, 250, 0.25)" strokeWidth="0.5" fill="none" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="38" stroke="rgba(129, 140, 248, 0.2)" strokeWidth="0.5" fill="none" />
              </svg>
              <svg className="absolute w-[280px] h-[280px] opacity-30 animate-[spin_20s_linear_infinite_reverse]" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="43" stroke="rgba(167, 139, 250, 0.2)" strokeWidth="0.5" fill="none" strokeDasharray="6 2" />
              </svg>

              {/* Orbiting cosmic dust particles */}
              <div className="orbit-dust-1" />
              <div className="orbit-dust-2" />
              <div className="orbit-dust-3" />

              {/* Central Core & Rotating Pointer */}
              <div className="cosmic-dial-core">
                <div className="cosmic-dial-core-inner">
                  <div className="cosmic-dial-core-dot" />
                </div>
              </div>

              {/* Laser Pointer beam */}
              <div 
                className="absolute w-[120px] h-[2px] bg-gradient-to-r from-transparent via-[#a78bfa]/60 to-[#a78bfa] origin-left" 
                style={{
                  transform: `rotate(${activeTab === 'mission' ? 180 : 0}deg) translateX(15px)`,
                  transition: 'transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 0 8px rgba(167, 139, 250, 0.5)'
                }} 
              />

              {/* Left Orbit Node: Mission */}
              <div 
                onClick={() => setActiveTab('mission')}
                className={`absolute left-0 cosmic-dial-node ${activeTab === 'mission' ? 'is-active' : ''}`}
              >
                <Target size={24} className={activeTab === 'mission' ? 'text-[#a78bfa]' : 'text-slate-400'} />
                <span>Mission</span>
              </div>

              {/* Right Orbit Node: Vision */}
              <div 
                onClick={() => setActiveTab('vision')}
                className={`absolute right-0 cosmic-dial-node ${activeTab === 'vision' ? 'is-active' : ''}`}
              >
                <Award size={24} className={activeTab === 'vision' ? 'text-[#a78bfa]' : 'text-slate-400'} />
                <span>Vision</span>
              </div>
            </div>

            {/* Right Side: Content Panel with Reliable Framer Motion Transition */}
            <div className="cosmic-display-panel overflow-hidden">
              <AnimatePresence mode="wait">
                {activeTab === 'mission' ? (
                  <motion.div 
                    key="mission"
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -25 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="cosmic-content-wrapper"
                  >
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[#a78bfa] shadow-[0_0_15px_rgba(167,139,250,0.15)]">
                        <Target size={24} />
                      </div>
                      <h2 className="sr-skip text-2xl font-bold tracking-tight text-[#ffffff] m-0">Our Mission</h2>
                    </div>
                    <p className="sr-skip text-slate-300 leading-relaxed mb-6 text-[16px]">
                      To deliver cutting-edge technology solutions that transform complex challenges into intuitive, scalable digital products, driving tangible value for our clients globally.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] hover:border-purple-500/25 transition-all duration-300 group">
                        <div className="flex items-center gap-2 mb-2 text-[#a78bfa]">
                          <Zap size={16} className="group-hover:scale-110 transition-transform duration-300" />
                          <h4 className="sr-skip text-sm font-semibold tracking-wide uppercase text-[#ffffff]">Agile Innovation</h4>
                        </div>
                        <p className="sr-skip text-xs text-slate-400 leading-normal">
                          Fast-paced iterations keeping you ahead of modern technological trends.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] hover:border-purple-500/25 transition-all duration-300 group">
                        <div className="flex items-center gap-2 mb-2 text-[#a78bfa]">
                          <Cpu size={16} className="group-hover:scale-110 transition-transform duration-300" />
                          <h4 className="sr-skip text-sm font-semibold tracking-wide uppercase text-[#ffffff]">Scalable Tech</h4>
                        </div>
                        <p className="sr-skip text-xs text-slate-400 leading-normal">
                          Future-proof architecture built with modularity and robust performance.
                        </p>
                      </div>
                    </div>
                    
                    {/* Stats Row */}
                    <div className="cosmic-stats-row">
                      <div className="cosmic-stat-card">
                        <div className="cosmic-stat-val">99.9%</div>
                        <div className="cosmic-stat-lbl">Uptime</div>
                      </div>
                      <div className="cosmic-stat-card">
                        <div className="cosmic-stat-val">2.5x</div>
                        <div className="cosmic-stat-lbl">Faster Speed</div>
                      </div>
                      <div className="cosmic-stat-card">
                        <div className="cosmic-stat-val">100%</div>
                        <div className="cosmic-stat-lbl">Secure Code</div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="vision"
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -25 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="cosmic-content-wrapper"
                  >
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[#818cf8] shadow-[0_0_15px_rgba(129,140,248,0.15)]">
                        <Award size={24} />
                      </div>
                      <h2 className="sr-skip text-2xl font-bold tracking-tight text-[#ffffff] m-0">Our Vision</h2>
                    </div>
                    <p className="sr-skip text-slate-300 leading-relaxed mb-6 text-[16px]">
                      To be the leading tech partner for businesses navigating the digital era, recognized for our innovation, AI integration, and commitment to engineering excellence.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] hover:border-indigo-500/25 transition-all duration-300 group">
                        <div className="flex items-center gap-2 mb-2 text-[#818cf8]">
                          <Sparkles size={16} className="group-hover:scale-110 transition-transform duration-300" />
                          <h4 className="sr-skip text-sm font-semibold tracking-wide uppercase text-[#ffffff]">AI Integration</h4>
                        </div>
                        <p className="sr-skip text-xs text-slate-400 leading-normal">
                          Harnessing next-gen cognitive automation and intelligent algorithms.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] hover:border-indigo-500/25 transition-all duration-300 group">
                        <div className="flex items-center gap-2 mb-2 text-[#818cf8]">
                          <Globe size={16} className="group-hover:scale-110 transition-transform duration-300" />
                          <h4 className="sr-skip text-sm font-semibold tracking-wide uppercase text-[#ffffff]">Global Standard</h4>
                        </div>
                        <p className="sr-skip text-xs text-slate-400 leading-normal">
                          Delivering world-class digital products with unmatched user experiences.
                        </p>
                      </div>
                    </div>

                    {/* Stats Row */}
                    <div className="cosmic-stats-row">
                      <div className="cosmic-stat-card">
                        <div className="cosmic-stat-val">AI-First</div>
                        <div className="cosmic-stat-lbl">Approach</div>
                      </div>
                      <div className="cosmic-stat-card">
                        <div className="cosmic-stat-val">Top 1%</div>
                        <div className="cosmic-stat-lbl">Engineers</div>
                      </div>
                      <div className="cosmic-stat-card">
                        <div className="cosmic-stat-val">Zero</div>
                        <div className="cosmic-stat-lbl">Tech Debt</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
