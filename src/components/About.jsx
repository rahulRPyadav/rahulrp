import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  User,
  Download,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  Target,
  Lightbulb,
  Rocket,
  Users,
  Sparkles,
} from "lucide-react";
import profileImg from "../assets/yesMe.jpg";

// GSAP ScrollTrigger Plugin Register
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  // Animation Refs
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const statsRef = useRef(null);
  const imageRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Left Content Fade & Slide Up Animation
      gsap.fromTo(
        leftColRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // 2. Stats Bar Stagger Animation
      gsap.fromTo(
        statsRef.current.children,
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
          },
        }
      );

      // 3. Profile Image Reveal Animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 80%",
          },
        }
      );

      // 4. Highlight Cards Stagger Effect
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  const highlights = [
    {
      icon: <Target className="w-5 h-5 text-purple-400" />,
      title: "Goal-Oriented",
      desc: "Focused on building impactful solutions.",
      glow: "group-hover:border-purple-500/50 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-blue-400" />,
      title: "Problem Solver",
      desc: "Love to solve real-world problems with code.",
      glow: "group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    },
    {
      icon: <Rocket className="w-5 h-5 text-indigo-400" />,
      title: "Fast Learner",
      desc: "Quick to adapt and learn new technologies.",
      glow: "group-hover:border-indigo-500/50 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]",
    },
    {
      icon: <Users className="w-5 h-5 text-cyan-400" />,
      title: "Team Player",
      desc: "Believe in teamwork and collaboration.",
      glow: "group-hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full bg-[#0b0f19] text-white py-20 px-4 sm:px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Ambient Lights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
        {/* Left Column: Text & Stats */}
        <div ref={leftColRef} className="lg:col-span-6 space-y-8 text-center sm:text-left">
          {/* Section Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#131824]/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-lg shadow-indigo-500/5">
            <User size={14} className="text-blue-400" />
            <span>About Me</span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Turning Ideas into <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                Digital Solutions
              </span>
            </h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mx-auto sm:mx-0" />
          </div>

          {/* Paragraphs */}
          <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
            <p>
              I'm{" "}
              <span className="text-white font-semibold">Rahul RP Yadav</span>,
              a passionate MERN Stack Developer dedicated to crafting scalable,
              efficient, and user-centric web applications.
            </p>
            <p>
             A BCA graduate with practical industry experience as a MERN Stack Developer, passionate about building scalable web applications. I bridge the gap between robust backend logic and sleek, user-friendly frontend interfaces.
            </p>
            <p className="p-3.5 bg-[#131824]/60 border border-gray-800/80 rounded-2xl backdrop-blur-sm">
              <Sparkles
                size={16}
                className="inline text-amber-400 mr-2 -mt-0.5"
              />
              Expanding horizon: Actively mastering{" "}
              <span className="text-white font-semibold">C#</span> &{" "}
              <span className="text-blue-400 font-semibold">
                .NET Ecosystem
              </span>{" "}
              to build robust enterprise-grade applications.
            </p>
          </div>

          {/* Stats Bar (2x2 on Mobile, 4x1 on Desktop) */}
          <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
            <div className="bg-[#131824]/80 border border-gray-800/80 hover:border-blue-500/40 rounded-2xl p-4 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
              <Code2 size={20} className="mx-auto text-blue-400 mb-1.5" />
              <p className="text-xl sm:text-2xl font-black text-white">15+</p>
              <p className="text-[11px] text-gray-400 font-medium">
                Projects Done
              </p>
            </div>

            <div className="bg-[#131824]/80 border border-gray-800/80 hover:border-purple-500/40 rounded-2xl p-4 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
              <Briefcase size={20} className="mx-auto text-purple-400 mb-1.5" />
              <p className="text-xl sm:text-2xl font-black text-white">1+</p>
              <p className="text-[11px] text-gray-400 font-medium">
                Year Experience
              </p>
            </div>

            <div className="bg-[#131824]/80 border border-gray-800/80 hover:border-indigo-500/40 rounded-2xl p-4 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
              <GraduationCap
                size={20}
                className="mx-auto text-indigo-400 mb-1.5"
              />
              <p className="text-xl sm:text-2xl font-black text-white">BCA</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                Rajasthan University
              </p>
            </div>

            <div className="bg-[#131824]/80 border border-gray-800/80 hover:border-pink-500/40 rounded-2xl p-4 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
              <Award size={20} className="mx-auto text-pink-400 mb-1.5" />
              <p className="text-xl sm:text-2xl font-black text-white">100%</p>
              <p className="text-[11px] text-gray-400 font-medium">
                Dedication
              </p>
            </div>
          </div>

          {/* Resume CTA & Signature */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-6 pt-2">
            <a
              href="https://docs.google.com/document/d/1lIweRHVY2r_8XYoQvojRkCOUxDj2usdNo_mhticaYK0/edit?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:scale-105 text-white font-semibold text-sm rounded-2xl flex items-center justify-center gap-2.5 shadow-xl shadow-blue-600/25 border border-blue-400/30 transition-all duration-300"
            >
              <Download size={18} />
              Download Resume
            </a>

            {/* Styled Signature text */}
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-2xl text-transparent bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text font-bold tracking-wide border-b border-indigo-500/40 pb-0.5">
                Rahul RP
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Image with Frame & Highlights */}
        <div 
          ref={imageRef} 
          className="lg:col-span-6 bg-[#131824]/60 border border-gray-800/80 rounded-3xl p-4 sm:p-6 backdrop-blur-xl shadow-2xl relative"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Main Image with Glow */}
            <div className="md:col-span-7 relative rounded-2xl overflow-hidden group border border-gray-800/80 shadow-2xl">
              <img
                src={profileImg}
                alt="Rahul RP"
                className="w-full h-[320px] sm:h-[380px] object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-80" />

              {/* Status Badge on Image */}
              <div className="absolute z-50 bottom-4 left-4 bg-[#0b0f19]/90 border border-emerald-500/30 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] font-semibold text-emerald-300">
                  Open for Opportunities
                </span>
              </div>
            </div>

            {/* Vertical Highlights Cards Stack */}
            <div className="md:col-span-5 space-y-3">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  ref={(el) => (cardsRef.current[index] = el)}
                  className={`group bg-[#182030]/80 border border-gray-800/80 rounded-2xl p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 cursor-pointer ${item.glow}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#0b0f19] rounded-xl border border-gray-800 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
