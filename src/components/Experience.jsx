import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Cpu, 
  Trophy, 
  Building2, 
  Calendar,
  Laptop
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const statsRef = useRef(null);
  const timelineCardsRef = useRef([]);
  const timelineDotsRef = useRef([]);
  const educationRef = useRef(null);

  const experiences = [
    {
      id: 1,
      role: "Full Stack Developer (Intern)",
      company: "AR INSTA IT Solutions, Jaipur",
      period: "May  2026 - Present",
      isCurrent: true,
      logoText: "AR",
      subLogoText: "INSTA",
      logoBg: "bg-gradient-to-br from-indigo-950/80 to-[#0f172a] border-indigo-500/40 text-indigo-400",
      description: "Gaining extensive hands-on experience in enterprise full-stack development using Angular, C#, .NET, and SQL Database. Simultaneously building custom web solutions through freelance projects.",
      tags: ["Angular", "C#", ".NET Core", "SQL Database", "Freelancing"]
    },
    {
      id: 2,
      role: "Web Development Intern",
      company: "HexSoftwares (Virtual)",
      period: "Jan 2026 - Feb 2026",
      isCurrent: false,
      logoText: "HEX",
      subLogoText: "SOFT",
      logoBg: "bg-gradient-to-br from-blue-950/60 to-indigo-950/60 border-blue-500/30 text-blue-400",
      description: "Gained hands-on experience in Web Development through a virtual internship. Applied modern frameworks and best practices to design and deploy responsive, user-friendly web applications.",
      tags: ["Web Development", "React.js", "Tailwind CSS", "Responsive Design"]
    },
    {
      id: 3,
      role: "Web Development Trainee",
      company: "WsCube Tech, Jaipur",
      period: "Jun 2025 - Jan 2026",
      isCurrent: false,
      isBuildingIcon: true,
      logoBg: "bg-gradient-to-br from-emerald-950/60 to-green-950/60 border-emerald-500/30 text-emerald-400",
      description: "Completed comprehensive hands-on training in frontend and backend web development. Engineered multiple real-world projects using React.js and Node.js while mastering Git & GitHub workflow.",
      tags: ["React.js", "Node.js", "JavaScript ES6+", "Git & GitHub", "REST APIs"]
    },
    {
      id: 4,
      role: "Web Development Trainee",
      company: "WsCube Tech, Jaipur",
      period: "Jun 2025 - Jan 2026",
      isCurrent: false,
      isBuildingIcon: true,
      logoBg: "bg-gradient-to-br from-emerald-950/60 to-green-950/60 border-emerald-500/30 text-emerald-400",
      description: "Completed comprehensive hands-on training in frontend and backend web development. Engineered multiple real-world projects using React.js and Node.js while mastering Git & GitHub workflow.",
      tags: ["React.js", "Node.js", "JavaScript ES6+", "Git & GitHub", "REST APIs"]
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Left Sub-Column Header & Paragraph Fade Up
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );

      // 2. Stats Grid Cards Stagger Entrance
      gsap.fromTo(
        statsRef.current.children,
        { opacity: 0, y: 25, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
          }
        }
      );

      // 3. Timeline Cards & Node Dots Stagger Reveal
      timelineCardsRef.current.forEach((card, index) => {
        if (!card) return;
        const dot = timelineDotsRef.current[index];

        gsap.fromTo(
          card,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.5,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
              }
            }
          );
        }
      });

      // 4. Education Card Entrance
      gsap.fromTo(
        educationRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: educationRef.current,
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="w-full bg-[#0b0f19] text-white py-16 px-4 sm:px-6 md:px-12 relative overflow-hidden"
    >
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        
        {/* Top Part: Work Experience Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sub-Column: Experience Header & Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div ref={headerRef} className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-indigo-400 text-[11px] font-bold uppercase tracking-wider">
                <Briefcase size={13} />
                <span>MY JOURNEY</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Work <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Experience</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed pt-1">
                My professional tech journey. Constantly writing clean code, solving complex issues, and shipping intuitive software.
              </p>
            </div>

            {/* Quick Stats Grid 2x2 */}
            <div ref={statsRef} className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-[#131824]/70 border border-gray-800/80 hover:border-purple-500/40 rounded-2xl p-3.5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
                <Briefcase size={18} className="mx-auto text-purple-400 mb-1" />
                <p className="text-lg font-black text-white">1+</p>
                <p className="text-[10px] text-gray-400 font-medium">Years Experience</p>
              </div>

              <div className="bg-[#131824]/70 border border-gray-800/80 hover:border-blue-500/40 rounded-2xl p-3.5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
                <Code2 size={18} className="mx-auto text-blue-400 mb-1" />
                <p className="text-lg font-black text-white">15+</p>
                <p className="text-[10px] text-gray-400 font-medium">Projects Built</p>
              </div>

              <div className="bg-[#131824]/70 border border-gray-800/80 hover:border-emerald-500/40 rounded-2xl p-3.5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
                <Cpu size={18} className="mx-auto text-emerald-400 mb-1" />
                <p className="text-lg font-black text-white">10+</p>
                <p className="text-[10px] text-gray-400 font-medium">Core Techs</p>
              </div>

              <div className="bg-[#131824]/70 border border-gray-800/80 hover:border-amber-500/40 rounded-2xl p-3.5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
                <Trophy size={18} className="mx-auto text-amber-400 mb-1" />
                <p className="text-lg font-black text-white">100%</p>
                <p className="text-[10px] text-gray-400 font-medium">Commitment</p>
              </div>
            </div>
          </div>

          {/* Right Sub-Column: Vertical Timeline Cards */}
          <div className="lg:col-span-7 relative pl-0 sm:pl-32 space-y-6">
            
            {/* Vertical Line */}
            <div className="absolute left-3 sm:left-[108px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-600/30" />

            {experiences.map((exp, index) => (
              <div 
                key={exp.id} 
                ref={(el) => (timelineCardsRef.current[index] = el)}
                className="relative group flex flex-col sm:flex-row items-start"
              >
                
                {/* Date/Year Badge */}
                <div className="sm:absolute sm:-left-[125px] sm:top-3.5 mb-2 sm:mb-0 sm:w-24 text-left sm:text-right z-20">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-300 bg-[#182030] px-2.5 py-1 rounded-full border border-indigo-500/30 group-hover:border-indigo-400 group-hover:shadow-[0_0_12px_rgba(99,102,241,0.3)] transition-all">
                    <Calendar size={10} className="text-indigo-400" />
                    {exp.period}
                  </span>
                </div>

                {/* Animated Timeline Node Dot */}
                <div 
                  ref={(el) => (timelineDotsRef.current[index] = el)}
                  className="absolute left-[3px] sm:left-[-15px] top-4 w-5 h-5 rounded-full bg-[#0b0f19] border-2 border-indigo-500 flex items-center justify-center z-10 group-hover:border-purple-400 group-hover:scale-125 transition-all duration-300"
                >
                  <div className="w-2 h-2 rounded-full bg-indigo-400 group-hover:bg-purple-300 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                </div>

                {/* Main Experience Card */}
                <div className="ml-7 sm:ml-4 w-full bg-[#131824]/70 border border-gray-800/80 hover:border-indigo-500/40 rounded-2xl p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(37,99,235,0.12)]">
                  
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      {/* Logo Container */}
                      <div className={`w-10 h-10 rounded-xl border flex flex-col items-center justify-center text-center p-1 font-bold flex-shrink-0 ${exp.logoBg}`}>
                        {exp.isBuildingIcon ? (
                          <Building2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <>
                            <span className="text-[11px] leading-none text-white font-extrabold">{exp.logoText}</span>
                            <span className="text-[7px] leading-none text-gray-400 font-medium">{exp.subLogoText}</span>
                          </>
                        )}
                      </div>

                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-xs text-indigo-400 font-semibold">{exp.company}</p>
                      </div>
                    </div>

                    {exp.isCurrent && (
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        Current Role
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-300 leading-relaxed mb-3">
                    {exp.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2.5 py-0.5 rounded-md bg-[#182030] text-gray-300 border border-gray-800 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Bottom Part: Education Section */}
        <div ref={educationRef} className="pt-6 border-t border-gray-800/60 space-y-4">
          
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-indigo-400 text-[11px] font-bold uppercase tracking-wider">
              <GraduationCap size={13} />
              <span>ACADEMIC BACKGROUND</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Education</h2>
          </div>

          {/* Education Card */}
          <div className="bg-[#131824]/70 border border-gray-800/80 hover:border-indigo-500/40 rounded-2xl p-4 sm:p-5 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-5 transition-all duration-300 hover:-translate-y-1">
            
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              {/* University Logo Emblem */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-950/60 to-amber-900/30 border border-amber-500/40 p-1.5 flex items-center justify-center flex-shrink-0 shadow-md">
                <div className="w-full h-full rounded-xl border border-amber-400/30 flex items-center justify-center text-amber-300 font-serif font-black text-sm">
                  RU
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">
                  Bachelor of Computer Applications (BCA)
                </h3>
                <p className="text-xs text-indigo-400 font-semibold">
                  Rajasthan University, Jaipur
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-[11px] text-gray-400">
                  <Calendar size={12} className="text-indigo-400" />
                  <span>2023 – 2026 | Graduated</span>
                </div>
              </div>
            </div>

            {/* CGPA Score Badge */}
            <div className="bg-[#182030] border border-gray-800 rounded-xl px-4 py-2.5 text-center flex-shrink-0 min-w-[90px]">
              <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold block">CGPA</span>
              <span className="text-xl font-black text-indigo-400">8.2</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
