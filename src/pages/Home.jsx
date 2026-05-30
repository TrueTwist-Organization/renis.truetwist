import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Globe, Cpu, Video, BrainCircuit, Palette, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';
import useAutoScroll from '../hooks/useAutoScroll';
import { blogPosts as initialBlogs } from '../data/blogData';
import { defaultReviews } from '../data/reviewData';
import { HomePageSections } from '../components/HomePageSections';
import GalaxyBackground from '../components/GalaxyBackground';
import '../components/GalaxyBackground.css';
import teamInnovators3DImage from '../assets/team-innovators.jpg';
import roboticHand from '../assets/robotic-hand.jpeg';
import spiralGalaxyImage from '../assets/spiral_galaxy.png';
import fullEarthImage from '../assets/full_earth.png';
import halfEarthImage from '../assets/half_earth.png';

// Local high-fidelity generated service graphics
import service3dWebsite from '../assets/service-3d-website.png';
import serviceAiFilm from '../assets/service-ai-film.png';
import serviceAutomation from '../assets/service-automation.png';
import servicePosterDesign from '../assets/service-poster-design.png';
import serviceVideoMarketing from '../assets/service-video-marketing.png';

const REVIEWS_STORAGE_KEY = 'tt_reviews_v12';

function loadReviewsFromStorage() {
  const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
  if (!saved) return defaultReviews;
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultReviews;
  } catch {
    return defaultReviews;
  }
}

const StatCounter = ({ end, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const endNum = parseInt(end.replace(/\D/g, ''));

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * endNum));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const services = [
  {
    id: '3d-animated-website',
    title: '3D Animated Website',
    text: 'Transform your digital presence with immersive, high-performance web experiences. We utilize cutting-edge 3D animations and interactive WebGL elements to captivate your audience from the first second. Our tailored cinematic designs ensure your brand stands out, maximizing user engagement and retention.',
    image: service3dWebsite,
    icon: <Globe size={24} />
  },
  {
    id: 'ai-short-film',
    title: 'AI Short Film',
    text: 'Experience the future of cinematic storytelling powered by advanced Generative AI pipelines. From initial concept and scriptwriting to highly realistic video generation and professional post-production, we create visually stunning short films that push the boundaries of modern digital art.',
    image: serviceAiFilm,
    icon: <BrainCircuit size={24} />
  },
  {
    id: 'marketing-automation',
    title: 'Marketing Automation',
    text: 'Streamline your customer acquisition with intelligent, data-driven automation. We build robust email funnels, dynamic response workflows, and seamless CRM integrations that nurture leads on autopilot. Maximize your conversion rates while saving your team hundreds of hours.',
    image: serviceAutomation,
    icon: <Cpu size={24} />
  },
  {
    id: 'website-poster-designing',
    title: 'Website & Poster Designing',
    text: 'Elevate your brand aesthetic with premium graphic layouts and high-converting website designs. Whether you need jaw-dropping digital posters for social campaigns or a complete UI/UX overhaul for your platform, our designs are meticulously crafted to communicate your core message instantly.',
    image: servicePosterDesign,
    icon: <Palette size={24} />
  },
  {
    id: 'video-story-marketing',
    title: 'Video Story Marketing',
    text: 'Capture attention in an era of endless scrolling. We produce engaging, vertical-format narratives and cinematic social stories tailored for maximum viral engagement. By combining sharp hooks with stunning visuals, we help your brand dominate platforms like Instagram Reels and TikTok.',
    image: serviceVideoMarketing,
    icon: <Video size={24} />
  }
];

const Home = () => {
  const navigate = useNavigate();
  useAutoScroll(30);
  const [latestBlogs, setLatestBlogs] = useState(() => {
    const saved = localStorage.getItem('tt_blogs_v9');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const filtered = Array.isArray(parsed) ? parsed.filter(b => b.status === 'Published') : [];
        return filtered.length > 0 ? filtered.slice(0, 3) : initialBlogs.slice(0, 3);
      } catch (e) {
        return initialBlogs.slice(0, 3);
      }
    }
    return initialBlogs.slice(0, 3);
  });

  useEffect(() => {
    const syncLatest = () => {
      const saved = localStorage.getItem('tt_blogs_v9');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setLatestBlogs(parsed.filter(b => b.status === 'Published').slice(0, 3));
          }
        } catch (e) { }
      }
    };
    window.addEventListener('storage', syncLatest);
    window.addEventListener('focus', syncLatest);
    return () => {
      window.removeEventListener('storage', syncLatest);
      window.removeEventListener('focus', syncLatest);
    };
  }, []);

  const [reviewsRaw, setReviewsRaw] = useState(loadReviewsFromStorage);

  useEffect(() => {
    const syncReviews = () => {
      setReviewsRaw(loadReviewsFromStorage());
    };
    window.addEventListener('storage', syncReviews);
    window.addEventListener('focus', syncReviews);
    return () => {
      window.removeEventListener('storage', syncReviews);
      window.removeEventListener('focus', syncReviews);
    };
  }, []);

  const serviceCardItems = services.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.text,
    imageSrc: s.image,
    href: `/services/${s.id}`,
    icon: s.icon
  }));

  const insightItems = useMemo(
    () =>
      latestBlogs.map((post) => ({
        id: post.id,
        url: { src: post.image },
        title: post.title,
        description: post.excerpt ?? '',
        tags: post.category ? [post.category] : [],
        blogHref: `/blog/${post.id}`,
      })),
    [latestBlogs],
  );

  const sectionProps = {
    serviceCardItems,
    insightItems,
    teamImage: teamInnovators3DImage,
    roboticHand,
    navigate,
  };

  const { scrollY } = useScroll();

  const vh = typeof window !== 'undefined' ? window.innerHeight : 1000;
  const zoomDuration = vh * 2.5; // 250vh of scroll time for the animation

  const heroContentOpacity = useTransform(scrollY, [0, zoomDuration * 0.2], [1, 0], { clamp: true });
  const heroContentY = useTransform(scrollY, [0, zoomDuration * 0.2], [0, -150], { clamp: true });
  
  // Earth scales up massively
  const earthScale = useTransform(scrollY, [0, zoomDuration * 0.4, zoomDuration * 0.9], [1, 2, 120], { clamp: true });
  // Earth fades out as it gets huge
  const earthOpacity = useTransform(scrollY, [zoomDuration * 0.7, zoomDuration * 0.95], [1, 0], { clamp: true });

  // Section 2 animation: Mathematically locked to viewport using inverse translation
  const rawSection2Y = useTransform(scrollY, [0, zoomDuration], [-zoomDuration, 0], { clamp: true });
  const section2Y = useSpring(rawSection2Y, { stiffness: 90, damping: 25, mass: 0.5 });

  const rawSection2Opacity = useTransform(scrollY, [zoomDuration * 0.6, zoomDuration * 0.95], [0, 1], { clamp: true });
  const section2Opacity = useSpring(rawSection2Opacity, { stiffness: 90, damping: 25, mass: 0.5 });

  const rawSection2Scale = useTransform(scrollY, [zoomDuration * 0.65, zoomDuration * 0.95], [0.85, 1], { clamp: true });
  const section2Scale = useSpring(rawSection2Scale, { stiffness: 90, damping: 25, mass: 0.5 });

  return (
    <div className="home-page galaxy-theme bg-[#0a0518]">
      
      {/* 1. Scroll Spacer (Provides the scrollbar for the zoom animation) */}
      <div style={{ height: zoomDuration }} />

      {/* 2. Fixed Portal Layer (Hero + Earth) */}
      {/* This layer stays perfectly fixed on top, and fades out when zoom completes */}
      <motion.div 
         className="fixed top-0 left-0 w-full h-screen overflow-hidden pointer-events-none"
         style={{ zIndex: 50, opacity: earthOpacity }}
      >
        <GalaxyBackground />
        <div className="home-flowing-energy" aria-hidden />

        <section className="hero hero-static-2d hero-galaxy h-screen flex flex-col justify-center relative overflow-hidden" style={{background: 'transparent'}}>
          <div className="galaxy-hero-glow" aria-hidden />
          <div className="container relative" style={{zIndex: 2}}>
            <motion.div 
              className="text-center max-w-4xl mx-auto flex flex-col items-center"
              style={{ opacity: heroContentOpacity, y: heroContentY }}
            >
              
              <motion.div className="mb-6" initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                <span className="badge hero-badge hero-badge--scale hero-badge--galaxy">
                  <Sparkles size={14} className="galaxy-sparkle-icon" />
                  <span className="hero-badge-dot" aria-hidden />
                  NEXT-GEN IT SOLUTIONS
                </span>
              </motion.div>

              <motion.h1 
                className="hero-title text-4xl sm:text-6xl lg:text-7xl tracking-tight mb-6 leading-tight premium-glow-text"
                style={{fontFamily: '"Mystery Quest", cursive', fontWeight: '400'}}
                initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}
              >
                AI-Powered <span className="hero-it-accent galaxy-text-shimmer text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] via-[#818cf8] to-[#c084fc]">IT</span> Solutions <br />for the Future
              </motion.h1>

              <motion.div className="galaxy-divider w-24 h-1.5 bg-gradient-to-r from-[#a78bfa] via-[#818cf8] to-[#c084fc] mb-8 rounded-full" initial={{ scaleX: 0, originX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.3 }} />

              <motion.p className="hero-lead text-base sm:text-lg md:text-xl mb-10 max-w-2xl leading-relaxed" style={{color: '#a0a0c0'}} initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
                We build smart, scalable and secure digital products using AI, Cloud and next-generation technologies to drive innovation and business growth.
              </motion.p>

              <motion.div className="hero-btns flex gap-4 mb-16 justify-center" initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
                <Link to="/contact" className="btn-primary hero-cta-primary-glow hero-btn-shimmer galaxy-btn-primary">
                  Let&apos;s Build Future <ArrowRight size={18} />
                </Link>
                <Link to="/portfolio" className="btn-outline hero-cta-glass galaxy-btn-outline">
                  View Our Work
                </Link>
              </motion.div>

              <motion.div className="hero-stats--premium w-full max-w-3xl" initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.65 }}>
                {[
                  { value: '300+', label: 'Projects Delivered', end: '300', suffix: '+' },
                  { value: '98%', label: 'Client Satisfaction', end: '98', suffix: '%' },
                  { value: '15+', label: 'Countries Served', end: '15', suffix: '+' },
                  { value: '24/7', label: 'Support', end: '24', suffix: '/7' },
                ].map(({ value, label, end, suffix }, i) => (
                  <React.Fragment key={label}>
                    {i > 0 && <div className="hero-stat-divider" aria-hidden />}
                    <div className="hero-stat hero-stat--premium">
                      <div className="hero-stat-value"><StatCounter end={end} suffix={suffix} /></div>
                      <div className="hero-stat-label">{label}</div>
                    </div>
                  </React.Fragment>
                ))}
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-1/2 w-[150%] max-w-[2000px] aspect-square pointer-events-none" style={{zIndex: 1, transform: 'translate(-50%, 60%)'}}>
            <motion.div style={{ scale: earthScale, width: '100%', height: '100%', transformOrigin: 'center center' }}>
              <motion.img 
                src={fullEarthImage} 
                alt="Earth Horizon" 
                className="w-full h-full object-cover opacity-80"
                style={{ 
                  mixBlendMode: 'screen', 
                  transformOrigin: 'center center',
                  WebkitMaskImage: 'radial-gradient(closest-side, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)',
                  maskImage: 'radial-gradient(closest-side, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)'
                }}
                initial={{ opacity: 0, rotate: 0 }} animate={{ opacity: 0.8, rotate: 360 }} transition={{ opacity: { duration: 1.5, ease: 'easeOut' }, rotate: { duration: 200, ease: 'linear', repeat: Infinity } }}
              />
            </motion.div>
          </div>
        </section>
      </motion.div>

      {/* 3. The Actual Page Content */}
      {/* Mathematically locked to the viewport using inverse y translation during zoom */}
      <motion.div 
        className="w-full relative z-10 bg-[#0a0518] overflow-hidden"
        style={{ 
          y: section2Y, 
          opacity: section2Opacity, 
          scale: section2Scale,
          willChange: "auto"
        }}
        transformTemplate={(props, generated) => {
          if (!props.y || parseFloat(props.y) === 0) return "none";
          return generated;
        }}
      >
        <HomePageSections {...sectionProps} />
      </motion.div>

    </div>
  );
};

export default Home;
