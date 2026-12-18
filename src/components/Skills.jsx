import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layout, Server, Database, Code, Wrench, GraduationCap, Sparkles } from 'lucide-react';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const progressBarsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Skill Category Cards Stagger Entrance
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // 2. Currently Learning Progress Bars Fill Animation
      progressBarsRef.current.forEach((bar) => {
        const targetWidth = bar.getAttribute("data-width");
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: targetWidth,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 85%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillCategories = [
    {
      title: "Frontend",
      icon: <Layout className="w-4 h-4 text-purple-400" />,
      skills: [
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", className: "invert" },
        { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
        {
  name: "Angular",
  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg"
},

      ],
    },
    {
      title: "Backend",
      icon: <Server className="w-4 h-4 text-blue-400" />,
      skills: [
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", className: "invert" },
        { name: "REST API", textIcon: "{}" },
        { name: "JWT", textIcon: "🔑" },
        { name: "Mongoose", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "Nodemailer", textIcon: "✉️" },
      ],
    },
    {
      title: "Database",
      icon: <Database className="w-4 h-4 text-emerald-400" />,
      skills: [
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "SQL Server", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg" },
        { name: "Mongoose", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      ],
    },
    {
      title: "Languages",
      icon: <Code className="w-4 h-4 text-amber-400" />,
      skills: [
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        {
  name: "TypeScript",
  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
},
      ],
    },
    {
      title: "Tools & Platforms",
      icon: <Wrench className="w-4 h-4 text-cyan-400" />,
      skills: [
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
        { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", className: "invert" },
        { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
        { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
        { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg", className: "invert" },
        { name: "Render", textIcon: "☁️" },
        { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
      ],
    },
  ];

  const currentlyLearning = [
    {
      name: "C# .NET",
      percentage: 80,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    },
    {
      name: "Angular",
      percentage: 50,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    },
    {
      name: "Next.js Advanced",
      percentage: 60,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      className: "invert",
    },
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="w-full bg-[#0b0f19] text-white py-14 px-4 sm:px-6 md:px-12 relative overflow-hidden"
    >
      
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Container */}
      <div className="max-w-6xl mx-auto space-y-10 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <p className="text-[11px] uppercase tracking-widest text-indigo-400 font-bold flex items-center justify-center gap-1.5">
            <Sparkles size={12} className="text-purple-400 animate-pulse" />
            <span>WHAT I KNOW</span>
            <Sparkles size={12} className="text-purple-400 animate-pulse" />
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            My <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Tech Stack</span> & Skills
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Technologies and tools I use to build modern, fast, and scalable web apps.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Skill Category Cards */}
          {skillCategories.map((category, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group bg-[#131824]/60 border border-gray-800/80 hover:border-indigo-500/40 rounded-2xl p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(37,99,235,0.12)] flex flex-col justify-between"
            >
              <div>
                {/* Header inside Card */}
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="p-2 bg-[#182030] rounded-xl border border-gray-800 group-hover:border-indigo-500/40 group-hover:scale-105 transition-all">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {category.title}
                    </h3>
                    <div className="h-[2px] w-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-0.5 group-hover:w-10 transition-all duration-300" />
                  </div>
                </div>

                {/* Compact Icons Grid */}
                <div className="grid grid-cols-4 gap-2.5 text-center">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex flex-col items-center gap-1 group/icon cursor-pointer">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#182030]/80 border border-gray-800/80 flex items-center justify-center p-2 group-hover/icon:border-indigo-400 group-hover/icon:scale-110 group-hover/icon:shadow-[0_0_15px_rgba(99,102,241,0.3)] group-hover/icon:bg-[#1f293d] transition-all duration-200">
                        {skill.icon ? (
                          <img
                            src={skill.icon}
                            alt={skill.name}
                            className={`w-full h-full object-contain ${skill.className || ''}`}
                          />
                        ) : (
                          <span className="text-indigo-400 font-mono font-bold text-xs">
                            {skill.textIcon}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-medium text-gray-400 group-hover/icon:text-white transition-colors truncate w-full">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Special Card: Currently Learning */}
          <div 
            ref={(el) => (cardsRef.current[skillCategories.length] = el)}
            className="group bg-[#131824]/60 border border-indigo-500/30 hover:border-indigo-500/50 rounded-2xl p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(168,85,247,0.12)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 bg-indigo-950/50 rounded-xl border border-indigo-500/30 text-purple-400 group-hover:scale-105 transition-all">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                    Currently Learning
                  </h3>
                  <div className="h-[2px] w-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-0.5 group-hover:w-10 transition-all duration-300" />
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-4 pt-1">
                {currentlyLearning.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <div className="flex items-center gap-2">
                        <img
                          src={item.icon}
                          alt={item.name}
                          className={`w-4 h-4 object-contain ${item.className || ''}`}
                        />
                        <span className="text-gray-200">{item.name}</span>
                      </div>
                      <span className="text-indigo-400 font-mono">{item.percentage}%</span>
                    </div>

                    <div className="w-full bg-[#182030] h-2 rounded-full overflow-hidden border border-gray-800/80 p-0.5">
                      <div
                        ref={(el) => (progressBarsRef.current[idx] = el)}
                        data-width={`${item.percentage}%`}
                        className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
