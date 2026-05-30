import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThreeDHelixPortfolio } from '../components/ui/ThreeDHelixPortfolio';
import './Portfolio.css';

const defaultProjects = [
  { id: 1, title: 'Helix Code Studio', category: 'Web', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop', desc: 'Custom cloud-native React & Next.js compiler environment with virtual terminal containers.' },
  { id: 2, title: 'Aura Compiler Tool', category: 'Software', image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=2070&auto=format&fit=crop', desc: 'High-performance Rust compiler and code bundler for next-gen JS/TS frameworks.' },
  { id: 3, title: 'GitGateway Hub', category: 'Software', image: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=2070&auto=format&fit=crop', desc: 'Distributed Git repository orchestration server designed for massive enterprise codebases.' },
  { id: 4, title: 'Vortex Async ORM', category: 'Software', image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop', desc: 'Type-safe database toolchain and database query mapper for Node.js backend services.' },
  { id: 5, title: 'Nova Code Copilot', category: 'AI', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop', desc: 'LLM-powered code completion agent and static vulnerability scanner trained on secure repositories.' },
  { id: 6, title: 'Apex UI Library', category: 'UI/UX', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2070&auto=format&fit=crop', desc: 'Highly accessible, modular, and customizable React component kit built on top of Tailwind CSS.' },
  { id: 7, title: 'Sentinel Kubernetes OS', category: 'Software', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070&auto=format&fit=crop', desc: 'Kubernetes cluster monitor dashboard and telemetry aggregator with AI anomaly alerts.' }
];

const categories = ['All', 'Web', 'Mobile', 'Software', 'AI', 'UI/UX'];

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState([]);

  React.useEffect(() => {
    const saved = localStorage.getItem('tt_portfolio_v3');
    let parsed = null;
    if (saved) {
      try {
        parsed = JSON.parse(saved);
      } catch (e) { }
    }

    if (!parsed || (parsed.length === 7 && parsed[0].title === 'AI Neural Core')) {
      localStorage.setItem('tt_portfolio_v3', JSON.stringify(defaultProjects));
      setProjects(defaultProjects);
    } else {
      setProjects(parsed);
    }

    // Disable aggressive global scroll snapping to allow smooth free-scrolling
    const originalScrollSnap = document.documentElement.style.scrollSnapType;
    document.documentElement.style.scrollSnapType = 'none';

    return () => {
      document.documentElement.style.scrollSnapType = originalScrollSnap;
    };
  }, []);

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="portfolio-page">

      {/* 3D Helix Portfolio Carousel */}
      <ThreeDHelixPortfolio projects={filteredProjects} />

      {/* Testimonials */}
      <section className="testimonials py-24 bg-[#050510]/50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container relative z-10">
          <div className="section-title text-center mb-16">
            <span className="badge mb-4">REVIEWS</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#ffffff]">
              Partner <span className="highlight">Testimonials</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Monil Patel",
                role: "Director of Operations",
                text: "True Twist transformed our digital operations. Their AI expertise helped us cut processing time significantly while improving overall efficiency."
              },
              {
                name: "Shubham Sharma",
                role: "CTO, FinTech Solutions",
                text: "The web infrastructure delivered by True Twist is top-notch. Our platform speed improved by 60%, and the user feedback has been overwhelming."
              }
            ].map((client, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="testim-card bg-white/[0.02] backdrop-blur-md p-12 rounded-[40px] border border-white/10 shadow-xl hover:shadow-2xl hover:border-[#a78bfa]/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.05]">
                  <Star size={80} className="text-[#a78bfa]" />
                </div>
                <div className="stars flex gap-1 mb-8">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={18} className="text-[#a78bfa] fill-[#a78bfa]" />)}
                </div>
                <p className="text-slate-300 text-xl italic leading-relaxed mb-10 relative z-10">"{client.text}"</p>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#818cf8] flex items-center justify-center text-[#ffffff] font-black text-xl shadow-lg shadow-[#a78bfa]/20">
                    {client.name[0]}
                  </div>
                  <div>
                    <h4 className="text-[#ffffff] text-lg font-bold">{client.name}</h4>
                    <span className="text-[#818cf8] text-xs font-black uppercase tracking-widest">{client.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
