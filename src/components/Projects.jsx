import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code2, 
  ExternalLink, 
  Globe, 
  Layers, 
  Layout, 
  Server, 
  ArrowRight,
  Plane,
  ShoppingBag,
  Languages,
  Sparkles
} from 'lucide-react';
import RequestCodeModal from './RequestCodeModal';

import ishikaImg from '../assets/ishika.png';
import debateImg from '../assets/debate.png';
import rlImg from '../assets/rl.png';
import arIImg from '../assets/arI.png';
import sqlImg from '../assets/sql.png';
import tbmsImg from '../assets/tbmsImg.png';

gsap.registerPlugin(ScrollTrigger);

// Custom SVG GitHub Icon
const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg 
    className={className} 
    fill="currentColor" 
    viewBox="0 0 24 24" 
    aria-hidden="true"
  >
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  // Modal open / close handle karne ke liye state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const filterRef = useRef(null);
  const cardsRef = useRef([]);

  const categories = [
    { name: 'All', icon: null },
    { name: 'Web Apps', icon: <Globe size={13} /> },
    { name: 'Full Stack', icon: <Layers size={13} /> },
    { name: 'Frontend', icon: <Layout size={13} /> },
    { name: 'Backend', icon: <Server size={13} /> },
  ];

  const projectsData = [
    {
      id: 1,
      title: "Travel Booking Website",
      category: "Full Stack",
      type: "Full Stack",
      description: "A complete MERN-based tour booking platform with authentication, admin dashboard, booking system and real-time updates.",
      image: ishikaImg,
      icon: <Plane className="w-4 h-4 text-purple-400" />,
      tags: [
        { name: "MongoDB", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
        { name: "Express.js", color: "text-gray-300 bg-gray-500/10 border-gray-500/20" },
        { name: "React", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
        { name: "Node.js", color: "text-green-400 bg-green-500/10 border-green-500/20" }
      ],
      demoUrl: "https://www.ishikatourandtravels.com/"
    },
    {
      id: 2,
      title: "DEBATE GENERATOR ",
      category: "Frontend",
      type: "Frontend",
      description: "Create engaging debate topics, organize balanced teams, and manage every session effortlessly.From topic generation to winner selection, everything you need is in one powerful platform.",
      image: debateImg,
      icon: <ShoppingBag className="w-4 h-4 text-purple-400" />,
      tags: [
        { name: "JavaScript", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
        { name: "CSS", color: "text-gray-300 bg-gray-500/10 border-gray-500/20" },
        { name: "HTML", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
        { name: "AOS Animation", color: "text-green-400 bg-green-500/10 border-green-500/20" }
      ],
      demoUrl: "https://rahulrpyadav.github.io/dg-pro"
    },
    {
      id: 3,
      title: "Interior Webiste",
      category: "Web Apps",
      type: "Web App",
      description: "A modern, visually engaging web application designed with a strong focus on creative UI, responsive design, smooth interactions, and user experience. The project combines structured web development with interactive elements and a polished visual interface to create an engaging digital experience.",
      image: rlImg,
      icon: <Languages className="w-4 h-4 text-purple-400" />,
      tags: [
        { name: "React", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
        { name: "API", color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
        { name: "CSS3", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
        { name: "JavaScript", color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" }
      ],
      demoUrl: "https://rlbyrpnewcolor.vercel.app/"
    },
    {
      id: 4,
      title: "Company Hiring Page",
      category: "Frontend",
      type: "Frontend",
      description: "A modern and responsive corporate hiring and career portal developed for ARINSTA PVT LTD to showcase current job openings and connect talented professionals with available career opportunities.",
      image: arIImg,
      icon: <Code2 className="w-4 h-4 text-purple-400" />,
      tags: [
        { name: "React", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
        { name: "Tailwind CSS", color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
        { name: "Framer Motion", color: "text-purple-400 bg-purple-500/10 border-purple-500/20" }
      ],
      demoUrl: "https://arinstabyrp.vercel.app/"
    },
    {
      id: 5,
      title: "SQL Handbook – SQL Learning",
      category: "Frontend",
      type: "Frontend",
      description: "Developed an interactive SQL learning platform covering Basic to Advanced SQL concepts. It provides a structured collection of SQL commands, syntax, and examples with categorized topics such as DML, DDL, Joins, Aggregates, Constraints, Procedures, Triggers, Indexes, and Transactions.",
      image: sqlImg,
      icon: <Code2 className="w-4 h-4 text-purple-400" />,
      tags: [
        { name: "React", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
        { name: "CSS3", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
        { name: "JavaScript", color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" }
      ],
      demoUrl: "https://sqlforyou.vercel.app/"
    },
  {
  id: 6,
  title: "Travel Booking Management System",
  category: "Web Apps",
  type: "Web App",
  description: "A modern Travel Booking Management System designed to manage customer bookings, travel schedules, vehicle details, payment information, and booking records efficiently. Features include booking entry management, advance payment tracking, customer details, and PDF report generation for easy record management.",
  image: tbmsImg,
  icon: <Plane className="w-4 h-4 text-purple-400" />,
  tags: [
    { name: "JavaScript", color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" },
    { name: "HTML5", color: "text-orange-400 bg-orange-500/10 border-orange-500/20" },
    { name: "CSS3", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { name: "PDF Report", color: "text-green-400 bg-green-500/10 border-green-500/20" }
  ],
  demoUrl: "https://tbms-sigma.vercel.app/"
}

    
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projectsData 
    : projectsData.filter(project => project.category === activeFilter);

  // 1. Initial Scroll Entrance & Header Parallax Effect
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -50, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );

      gsap.fromTo(
        filterRef.current.children,
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: filterRef.current,
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 2. High-Impact Staggered Elastic Entrance on Filter Change
  useEffect(() => {
    const validCards = cardsRef.current.filter(Boolean);
    if (validCards.length > 0) {
      gsap.fromTo(
        validCards,
        { 
          opacity: 0, 
          y: 60, 
          scale: 0.88,
          rotationX: 15,
          filter: "blur(8px)"
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "all"
        }
      );
    }
  }, [activeFilter, filteredProjects]);

  // 3. Dynamic 3D Card Tilt Effect on Mouse Movement
  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(card, {
      rotationY: x / 12,
      rotationX: -y / 12,
      transformPerspective: 1000,
      ease: "power1.out",
      duration: 0.3
    });
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    gsap.to(card, {
      rotationY: 0,
      rotationX: 0,
      ease: "power2.out",
      duration: 0.5
    });
  };

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="w-full bg-[#0b0f19] text-white py-16 px-4 sm:px-6 md:px-12 relative overflow-hidden"
    >
      {/* Dynamic Background Ambient Light Flares */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-10 relative z-10">
        
        {/* Header */}
        <div ref={headerRef} className="text-center space-y-2">
          <p className="text-[11px] uppercase tracking-widest text-indigo-400 font-bold flex items-center justify-center gap-1.5">
            <Sparkles size={12} className="text-purple-400 animate-pulse" />
            <span>WHAT I BUILD</span>
            <Sparkles size={12} className="text-purple-400 animate-pulse" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Featured <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Real-world web applications built with modern tools, clean architecture, and responsive design.
          </p>
        </div>

        {/* Filter Pills Bar */}
        <div ref={filterRef} className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveFilter(cat.name)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 border cursor-pointer ${
                activeFilter === cat.name
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/40 scale-105'
                  : 'bg-[#131824]/80 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 hover:bg-[#182030]'
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => (cardsRef.current[index] = el)}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
              className="group bg-[#131824]/60 border border-gray-800/80 rounded-2xl overflow-hidden backdrop-blur-xl hover:border-indigo-500/50 transition-colors duration-300 hover:shadow-[0_15px_30px_rgba(99,102,241,0.2)] flex flex-col justify-between cursor-pointer transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div>
                {/* Image Container */}
                <div className="relative h-44 overflow-hidden bg-gray-950">
                  <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 bg-[#0b0f19]/90 backdrop-blur-md border border-gray-800 text-white text-[10px] font-semibold rounded-full">
                    {project.type}
                  </span>
                  
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131824] via-[#131824]/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />

                  {/* Quick Action Links Overlay */}
                  <div className="absolute inset-0 bg-[#0b0f19]/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg transition-transform duration-200 hover:scale-110 flex items-center gap-1.5 text-xs font-semibold"
                    >
                      <ExternalLink size={14} />
                      <span>Demo</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="p-2.5 bg-[#182030] hover:bg-[#222c42] border border-gray-700 text-white rounded-xl transition-transform duration-200 hover:scale-110 flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </button>
                  </div>
                </div>

                {/* Card Main Body */}
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-[#182030] rounded-lg border border-gray-800/80 group-hover:border-indigo-500/40 transition-colors">
                      {project.icon}
                    </div>
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors truncate">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`text-[9px] px-2 py-0.5 rounded-md border font-medium ${tag.color}`}
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-4 py-3 border-t border-gray-800/60 flex items-center justify-between text-xs mt-2 bg-[#0d121f]/50">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium transition-colors text-[11px]"
                >
                  <span>Live Preview</span>
                  <ExternalLink size={11} />
                </a>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-[11px] cursor-pointer"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Repository</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-[#131824] hover:bg-[#182030] border border-gray-800 hover:border-indigo-500/40 text-white text-xs font-semibold rounded-full flex items-center gap-2 transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
          >
            <span>✨</span> View All Projects on GitHub
            <ArrowRight size={14} className="text-indigo-400" />
          </button>
        </div>

      </div>

      {/* Polite Modal Component */}
      <RequestCodeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default Projects;  
