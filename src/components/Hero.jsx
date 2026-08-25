import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Download,
  Rocket,
  Mail,
  ChevronDown,
  Code2,
  Briefcase,
  GraduationCap,
  UserCheck,
} from "lucide-react";
import profileImg from '../assets/yesMe.jpg';

// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const profileRef = useRef(null);
  const badgesRef = useRef([]);
  const metricsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Left Content Animation
      gsap.fromTo(
        leftColRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        }
      );

      // 2. Center Profile Image Animation
      gsap.fromTo(
        profileRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "back.out(1.4)",
          delay: 0.2,
        }
      );

      // 3. Floating Tech Badges Stagger Pop-in
      gsap.fromTo(
        badgesRef.current,
        { opacity: 0, scale: 0, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          delay: 0.5,
        }
      );

      // 4. Metrics Bar Entrance
      gsap.fromTo(
        metricsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.8,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#0b0f19] text-white pt-28 pb-16 px-4 sm:px-6 md:px-12 flex flex-col justify-between overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Grid Accent */}
      <div className="absolute bottom-10 left-6 text-gray-700/30 hidden md:block">
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-gray-700/50 rounded-full" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto z-10">
        {/* Left Column - Intro & CTA */}
        <div ref={leftColRef} className="lg:col-span-6 space-y-6 text-center lg:text-left">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm">
            <span className="animate-bounce">👋</span> Hello, I'm
          </div>

          {/* Name Header */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            Rahul{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent drop-shadow-sm">
              RP
            </span>
          </h1>

          {/* Role Subtitle */}
          <p className="text-lg sm:text-2xl font-semibold text-gray-300 leading-snug">
            MERN Stack Developer <span className="text-blue-500">|</span> BCA
            Final Year
            <br />
            <span className="text-gray-400 font-normal">Aspiring </span>
            <span className="text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded-lg border border-blue-500/20 inline-block mt-1 sm:mt-0">
              .NET
            </span>{" "}
            Developer
          </p>

          {/* Description */}
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
            I build responsive, scalable, and user-friendly web applications
            using the MERN stack. Passionate about solving real-world problems
            and continuously learning modern technologies.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="https://docs.google.com/document/d/1lIweRHVY2r_8XYoQvojRkCOUxDj2usdNo_mhticaYK0/edit?usp=sharing"
              target="_blank"      
              rel="noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:scale-105 text-white font-semibold text-sm rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all duration-300 border border-blue-400/30"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#projects"
              className="px-6 py-3 bg-[#131824]/80 hover:bg-[#1a2133] border border-gray-800 hover:border-gray-700 text-white font-semibold text-sm rounded-xl flex items-center gap-2 transition-all duration-300 backdrop-blur-md"
            >
              <Rocket size={18} className="text-indigo-400" />
              View Projects
            </a>

            <a
              href="#contact"
              className="p-3 bg-[#131824]/80 hover:bg-[#1a2133] border border-gray-800 hover:border-blue-500/40 text-gray-300 hover:text-white rounded-xl transition-all duration-300 backdrop-blur-md"
              aria-label="Email Me"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
            {/* GitHub */}
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-xl bg-[#131824]/90 border border-gray-800/90 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 hover:scale-110 transition-all duration-300"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/rahul-rp-yadav-657bb0257/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-xl bg-[#131824]/90 border border-gray-800/90 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400/50 hover:scale-110 transition-all duration-300"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            {/* Mail */}
            <a
              href="mailto:ranand.tech@gmail.com"
              aria-label="Email"
              className="w-10 h-10 rounded-xl bg-[#131824]/90 border border-gray-800/90 flex items-center justify-center text-gray-400 hover:text-red-400 hover:border-red-400/50 hover:scale-110 transition-all duration-300"
            >
              <Mail size={18} />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/rparpd?igsh=MWgzc2N3bng2Z2Rzcw=="
              aria-label="Instagram"
              className="w-10 h-10 rounded-xl bg-[#131824]/90 border border-gray-800/90 flex items-center justify-center text-gray-400 hover:text-pink-400 hover:border-pink-400/50 hover:scale-110 transition-all duration-300"
            >
              <svg
                className="w-4 h-4 fill-none stroke-current stroke-2"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column - Profile Image & Floating Tech Badges */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center pt-6 lg:pt-0">
          <div ref={profileRef} className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-blue-500/30 bg-gradient-to-b from-blue-600/20 via-indigo-600/10 to-transparent shadow-[0_0_80px_rgba(37,99,235,0.25)] animate-pulse" />

            <img
              src={profileImg}
              alt="Rahul RP"
              className="w-full h-full object-cover object-[center_22%] rounded-full z-10 relative border-4 border-[#131824] shadow-2xl"
            />

            {/* Floating Tech Badges */}

            {/* React */}
            <div 
              ref={(el) => (badgesRef.current[0] = el)}
              className="absolute -top-3 left-6 sm:left-10 z-20 bg-[#131824]/90 border border-blue-500/30 p-2 sm:p-2.5 rounded-2xl flex flex-col items-center shadow-xl backdrop-blur-md animate-[bounce_4s_infinite] hover:[animation-play-state:paused] hover:scale-125 hover:z-30 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] hover:bg-[#182238] transition-all duration-300 cursor-pointer group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-xs group-hover:bg-blue-500/20 group-hover:scale-110 transition-all">
                ⚛
              </div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-300 group-hover:text-white transition-colors mt-1">
                React
              </span>
            </div>

            {/* Node.js */}
            <div 
              ref={(el) => (badgesRef.current[1] = el)}
              className="absolute top-1/3 -left-4 sm:-left-8 z-20 bg-[#131824]/90 border border-green-500/30 p-2 sm:p-2.5 rounded-2xl flex flex-col items-center shadow-xl backdrop-blur-md animate-[bounce_5s_infinite] hover:[animation-play-state:paused] hover:scale-125 hover:z-30 hover:border-green-400 hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] hover:bg-[#14291f] transition-all duration-300 cursor-pointer group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-green-500/10 text-green-400 flex items-center justify-center font-bold text-xs group-hover:bg-green-500/20 group-hover:scale-110 transition-all">
                JS
              </div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-300 group-hover:text-white transition-colors mt-1">
                Node.js
              </span>
            </div>

            {/* MongoDB */}
            <div 
              ref={(el) => (badgesRef.current[2] = el)}
              className="absolute bottom-6 left-2 sm:left-4 z-20 bg-[#131824]/90 border border-emerald-500/30 p-2 sm:p-2.5 rounded-2xl flex flex-col items-center shadow-xl backdrop-blur-md animate-[bounce_4.5s_infinite] hover:[animation-play-state:paused] hover:scale-125 hover:z-30 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] hover:bg-[#132b23] transition-all duration-300 cursor-pointer group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                🍃
              </div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-300 group-hover:text-white transition-colors mt-1">
                MongoDB
              </span>
            </div>

            {/* Express.js */}
            <div 
              ref={(el) => (badgesRef.current[3] = el)}
              className="absolute top-2 right-4 sm:right-6 z-20 bg-[#131824]/90 border border-gray-700 p-2 sm:p-2.5 rounded-2xl flex flex-col items-center shadow-xl backdrop-blur-md animate-[bounce_3.8s_infinite] hover:[animation-play-state:paused] hover:scale-125 hover:z-30 hover:border-gray-400 hover:shadow-[0_0_25px_rgba(156,163,175,0.5)] hover:bg-[#202738] transition-all duration-300 cursor-pointer group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gray-500/10 text-gray-300 flex items-center justify-center font-bold text-xs group-hover:bg-gray-500/20 group-hover:scale-110 transition-all">
                ex
              </div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-300 group-hover:text-white transition-colors mt-1">
                Express.js
              </span>
            </div>

            {/* JavaScript */}
            <div 
              ref={(el) => (badgesRef.current[4] = el)}
              className="absolute top-1/3 -right-4 sm:-right-8 z-20 bg-[#131824]/90 border border-yellow-500/30 p-2 sm:p-2.5 rounded-2xl flex flex-col items-center shadow-xl backdrop-blur-md animate-[bounce_4.2s_infinite] hover:[animation-play-state:paused] hover:scale-125 hover:z-30 hover:border-yellow-400 hover:shadow-[0_0_25px_rgba(234,179,8,0.6)] hover:bg-[#2e2b17] transition-all duration-300 cursor-pointer group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-yellow-500/10 text-yellow-400 flex items-center justify-center font-bold text-xs group-hover:bg-yellow-500/20 group-hover:scale-110 transition-all">
                JS
              </div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-300 group-hover:text-white transition-colors mt-1">
                JavaScript
              </span>
            </div>

            {/* .NET */}
            <div 
              ref={(el) => (badgesRef.current[5] = el)}
              className="absolute bottom-6 right-2 sm:right-4 z-20 bg-[#131824]/90 border border-purple-500/30 p-2 sm:p-2.5 rounded-2xl flex flex-col items-center shadow-xl backdrop-blur-md animate-[bounce_4.8s_infinite] hover:[animation-play-state:paused] hover:scale-125 hover:z-30 hover:border-purple-400 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:bg-[#281838] transition-all duration-300 cursor-pointer group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold text-xs group-hover:bg-purple-500/20 group-hover:scale-110 transition-all">
                C#
              </div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-300 group-hover:text-white transition-colors mt-1">
                .NET
              </span>
            </div>
          </div>

          {/* Metrics Bar */}
          <div ref={metricsRef} className="w-full max-w-lg mt-10 sm:mt-12 bg-[#131824]/80 border border-gray-800/80 backdrop-blur-md rounded-2xl p-4 grid grid-cols-4 gap-2 text-center shadow-2xl">
            <div className="space-y-1">
              <Code2 size={18} className="mx-auto text-blue-400" />
              <p className="text-base sm:text-lg font-black text-white">15+</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                Projects
              </p>
            </div>

            <div className="space-y-1 border-l border-gray-800">
              <Briefcase size={18} className="mx-auto text-purple-400" />
              <p className="text-base sm:text-lg font-black text-white">1+</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                Year Exp.
              </p>
            </div>

            <div className="space-y-1 border-l border-gray-800">
              <GraduationCap size={18} className="mx-auto text-indigo-400" />
              <p className="text-base sm:text-lg font-black text-white">BCA</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                Rajasthan University
              </p>
            </div>

            <div className="space-y-1 border-l border-gray-800">
              <UserCheck size={18} className="mx-auto text-pink-400" />
              <p className="text-base sm:text-lg font-black text-white">100%</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                Dedication
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="flex flex-col items-center gap-1 text-gray-500 hover:text-white text-xs mt-8 z-10 transition-colors animate-bounce cursor-pointer"
      >
        <span>Scroll Down</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
};

export default Hero;