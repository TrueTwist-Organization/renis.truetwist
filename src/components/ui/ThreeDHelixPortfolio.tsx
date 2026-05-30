"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  desc: string;
}

interface ThreeDHelixPortfolioProps {
  projects: Project[];
}

export const ThreeDHelixPortfolio = ({ projects }: ThreeDHelixPortfolioProps) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dragStartX = useRef(0);
  const dragStartRotation = useRef(0);
  const autoRotateTimer = useRef<any>(null);
  const isInteracting = useRef(false);
  const interactionTimeout = useRef<any>(null);

  // Set initial selected project
  useEffect(() => {
    if (projects.length > 0 && !selectedProject) {
      setSelectedProject(projects[0]);
    }
  }, [projects, selectedProject]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardWidth = isMobile ? 120 : 180;
  const cardHeight = isMobile ? 180 : 260;

  // Cylinder radius based on number of items to prevent overlap
  const radius = isMobile 
    ? Math.max(120, projects.length * 22) 
    : Math.max(220, projects.length * 40);
  const angleStep = projects.length > 0 ? 360 / projects.length : 0;

  // Auto-rotate effect
  useEffect(() => {
    const startAutoRotate = () => {
      autoRotateTimer.current = setInterval(() => {
        const shouldRotate = isMobile 
          ? !isDragging 
          : (!isInteracting.current && !isDragging);
        if (shouldRotate) {
          setCurrentRotation((prev) => prev - 0.3); // Continuous right-to-left rotation
        }
      }, 30);
    };

    startAutoRotate();

    return () => {
      if (autoRotateTimer.current) clearInterval(autoRotateTimer.current);
    };
  }, [isDragging, isMobile]);

  // Reset auto-rotate after user interaction ends
  const resetInteractionTimer = () => {
    isInteracting.current = true;
    if (interactionTimeout.current) clearTimeout(interactionTimeout.current);
    interactionTimeout.current = setTimeout(() => {
      isInteracting.current = false;
    }, 1500); // Resume auto-rotate after 1.5 seconds of inactivity
  };

  // Drag handlers
  const handleStart = (clientX: number) => {
    setIsDragging(true);
    dragStartX.current = clientX;
    dragStartRotation.current = currentRotation;
    resetInteractionTimer();
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;
    const deltaX = clientX - dragStartX.current;
    // Speed factor: 0.45 degrees per pixel dragged
    setCurrentRotation(dragStartRotation.current + deltaX * 0.45);
    resetInteractionTimer();
  };

  const handleEnd = () => {
    setIsDragging(false);
    isInteracting.current = false; // Resume auto-rotate immediately when drag/touch ends
  };

  // Mouse drag handlers
  const onMouseDown = (e: React.MouseEvent) => {
    handleStart(e.clientX);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  const onMouseMove = (e: MouseEvent) => {
    handleMove(e.clientX);
  };

  const onMouseUp = () => {
    handleEnd();
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };

  // Touch drag handlers
  const onTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    handleEnd();
  };

  // Click handler to select and rotate card to front
  const handleCardClick = (project: Project, idx: number) => {
    setSelectedProject(project);
    resetInteractionTimer();
    
    // Calculate the target angle so that this card faces directly front (0 degrees relative to view)
    const targetAngle = -idx * angleStep;
    
    // Normalize targetAngle to be closest to currentRotation to prevent spinning multiple times
    const currentNormalized = currentRotation % 360;
    let diff = (targetAngle - currentNormalized) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    
    setCurrentRotation(currentRotation + diff);
  };

  const rotateLeft = () => {
    setCurrentRotation((prev) => prev + angleStep);
    resetInteractionTimer();
  };

  const rotateRight = () => {
    setCurrentRotation((prev) => prev - angleStep);
    resetInteractionTimer();
  };

  return (
    <div className="relative w-full bg-transparent py-20 px-4 sm:px-8 md:px-16 overflow-hidden" style={{ scrollSnapAlign: "start" }}>
      
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-[#a78bfa] text-xs font-black uppercase tracking-widest mb-4">
          <Sparkles size={12} /> PORTFOLIO
        </span>
        <h2 className="text-4xl sm:text-6xl font-black text-[#ffffff] tracking-tight mb-4">
          Our Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] via-[#c084fc] to-[#818cf8]">Showcase</span>
        </h2>
        <p className="text-[#cbd5e1] max-w-2xl mx-auto text-sm sm:text-base">
          Explore our collection of high-performance websites and AI-powered systems through our interactive 3D cylinder display.
        </p>
      </div>

      {/* Interactive Layout (Split-Screen) */}
      <div className="flex flex-col lg:flex-row gap-12 items-center justify-between w-full max-w-7xl mx-auto relative z-10 min-h-[520px]">
        
        {/* Left Side: Preview Project Details */}
        <div className="w-full lg:w-[45%] flex flex-col justify-between p-6 sm:p-8 bg-[#0c0c20]/60 backdrop-blur-3xl border border-[#ffffff]/10 rounded-[32px] shadow-2xl relative min-h-[480px] h-full">
          <AnimatePresence mode="wait">
            {selectedProject ? (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col h-full justify-between"
              >
                {/* Large Preview Image */}
                <div 
                  className="relative w-full h-[220px] sm:h-[260px] rounded-[24px] overflow-hidden mb-6 shadow-lg border border-[#ffffff]/5 cursor-pointer group"
                  onClick={() => setIsModalOpen(true)}
                >
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/80 via-transparent to-transparent" />
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-[#a78bfa]/90 to-[#818cf8]/90 text-[#ffffff] text-[10px] font-black px-3.5 py-2 rounded-full backdrop-blur-md tracking-widest uppercase">
                    {selectedProject.category}
                  </span>
                </div>

                {/* Content Details */}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#ffffff] mb-3 leading-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-[#cbd5e1] text-xs sm:text-sm leading-relaxed mb-6">
                    {selectedProject.desc}
                  </p>
                </div>

                {/* View Details Button */}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-gradient-to-r from-[#a78bfa] to-[#818cf8] text-[#ffffff] font-black px-6 py-3.5 rounded-full hover:shadow-[0_10px_30px_rgba(167,139,250,0.4)] transition-all w-fit uppercase tracking-widest text-[10px] flex items-center gap-2"
                >
                  Launch Project <ArrowRight size={12} />
                </button>
              </motion.div>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400">
                Select a project from the 3D orbit
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: 3D Cylinder / Round Bottle Shape Orbit */}
        <div 
          className="w-full lg:w-[50%] h-[480px] flex flex-col items-center justify-center relative select-none"
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          {/* 3D Viewport wrapper */}
          <div 
            className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing" 
            style={{ perspective: "1000px" }}
          >
            {/* The Cylinder Container */}
            <motion.div
              className="relative"
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                transformStyle: "preserve-3d",
              }}
              animate={{
                rotateY: currentRotation,
                rotateX: -12, // Slight tilt down to give a 3D bottle perspective
              }}
              transition={isDragging ? { type: "tween", ease: "linear", duration: 0 } : { type: "spring", stiffness: 60, damping: 18 }}
            >
              {projects.map((project, idx) => {
                const angle = idx * angleStep;
                const isActive = selectedProject?.id === project.id;
                
                return (
                  <div
                    key={project.id}
                    onClick={() => handleCardClick(project, idx)}
                    className={`absolute inset-0 rounded-[24px] p-0.5 border transition-all duration-300 ${
                      isActive
                        ? "border-[#a78bfa] shadow-[0_0_25px_rgba(167,139,250,0.35)] scale-105"
                        : "border-[#ffffff]/10 opacity-70 hover:opacity-100"
                    }`}
                    style={{
                      width: `${cardWidth}px`,
                      height: `${cardHeight}px`,
                      position: "absolute",
                      transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                      backfaceVisibility: "hidden",
                      backgroundColor: "rgba(10, 5, 24, 0.95)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Project Image */}
                    <div className="w-full h-[65%] overflow-hidden rounded-[20px] relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover pointer-events-none"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.onerror = null;
                          target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/80 via-transparent to-transparent" />
                    </div>
                    {/* Project Text info */}
                    <div className="p-2 sm:p-3 text-center">
                      <span className="text-[7px] sm:text-[8px] font-black uppercase text-[#a78bfa] tracking-widest block">
                        {project.category}
                      </span>
                      <h4 className="text-[10px] sm:text-xs font-bold text-[#ffffff] truncate mt-1">
                        {project.title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Quick Manual Spin Controls */}
          <div className="flex gap-4 mt-4 relative z-20">
            <button 
              onClick={rotateLeft}
              className="p-3 rounded-full bg-[#ffffff]/10 border border-[#ffffff]/20 text-[#ffffff] hover:bg-[#ffffff]/25 hover:border-[#ffffff]/45 transition-all shadow-md"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={rotateRight}
              className="p-3 rounded-full bg-[#ffffff]/10 border border-[#ffffff]/20 text-[#ffffff] hover:bg-[#ffffff]/25 hover:border-[#ffffff]/45 transition-all shadow-md"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>

      {/* Cinematic Modal */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#050510]/85 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              className="relative w-full max-w-4xl bg-[#0c0c20] rounded-[30px] sm:rounded-[40px] overflow-hidden border border-[#ffffff]/10 flex flex-col md:flex-row shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 bg-[#ffffff]/5 text-[#cbd5e1] rounded-full hover:bg-[#a78bfa] hover:text-[#ffffff] transition-colors"
              >
                <X size={18} />
              </button>

              <div className="w-full md:w-1/2 h-[220px] md:h-auto overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop";
                  }}
                />
              </div>

              <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-center">
                <span className="text-[#a78bfa] font-black tracking-[0.3em] text-[9px] sm:text-[10px] uppercase mb-3 block">
                  {selectedProject.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#ffffff] mb-4 leading-tight">
                  {selectedProject.title}
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-[#a78bfa] to-[#818cf8] mb-4 sm:mb-5 rounded-full" />
                <p className="text-[#cbd5e1] text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8">
                  {selectedProject.desc}
                  <br /><br />
                  Our engineering team delivered this state-of-the-art solution using AI-driven architecture and cloud-native technologies, ensuring maximum scalability and user engagement.
                </p>
                <button className="bg-gradient-to-r from-[#a78bfa] to-[#818cf8] text-[#ffffff] font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-full hover:shadow-[0_10px_30px_rgba(167,139,250,0.4)] transition-all w-fit uppercase tracking-widest text-[9px] sm:text-[10px]">
                  Start Your Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
