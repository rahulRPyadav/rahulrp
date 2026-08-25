import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  MessageSquare, 
  Star, 
  Quote, 
  Send, 
  Download,
  Mail,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

import nishaImg from '../assets/nisha.jpeg';
import sUImg from '../assets/sureshU.jpg';
import kGImg from '../assets/kamaleshG.jpg';
import shwImg from '../assets/shw.jpg';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const sliderRef = useRef(null);
  const ctaRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      quote: "Rahul RP enjoys turning ideas into practical, efficient, and user-friendly digital solutions. With a continuous learning mindset, he actively explores new technologies and development practices. He believes in writing clean, maintainable, and reliable code while paying attention to every detail. Rahul is always eager to take on new challenges, improve his skills, and grow as a developer. His goal is to consistently create meaningful solutions that deliver real value.",
      author: "Suresh Yadav",
      role: " Salesforce Developer ",
      company: "Tech Mahindra",
      avatar: sUImg,
      linkedin: "https://www.linkedin.com/in/suresh-yadav-6b4a3b61/"
    },
        {
      id: 2,
      quote: "Highly recommend Rahul! Having cross-collaborated with him while he was at WsCube Tech, I can say firsthand that he’s an incredibly talented full-stack engineer. He has a knack for solving tricky technical problems quickly without cutting corners on code quality. He takes full ownership of his work and is an all-around great teammate.",
      author: "Shweta Yadav",
      role: "Senior Account Executive",
      company: " Cheil India (Samsung Group)", 
      avatar: shwImg ,
      linkedin: "https://www.linkedin.com/in/shweta-yadav-068/"
    },
    {
      id: 3,
      quote: "Rahul RP has a great attitude and maintains a consistently positive approach toward his work. He is reliable, dedicated, and always focused on delivering high-quality results. His clean and well-structured code reflects his strong technical skills and attention to detail. He takes responsibility for his work and always strives to meet deadlines effectively. His commitment, teamwork, and willingness to support others make him a valuable team member.",
      author: "Nisha Sehrawat",
      role: "HR",
      company: "INSTA IT SERVICES",
      avatar: nishaImg,
      linkedin: "https://www.linkedin.com/in/nisha-sehrawat-292283281/"
    },
    {
      id: 4,
      quote: "Rahul has a great attitude and is always positive at work. He is very consistent and always completes his work on time. His code is clean, simple, and easy to understand. He always tries to do his best and improve his skills. He is helpful, supportive, and works well with the team. His hard work and commitment make him a valuable team member..",
      author: "Kamlesh Yadav",
      role: "Dotnet Developer",
      company: "AR INSTA IT Solutions",
      avatar: kGImg,
      linkedin: "https://www.linkedin.com/in/kamlesh-yadav-6955a6284/"
    },
    

    {
      id: 5,
      quote: "Rahul is quick to adapt to new technology stacks. His contributions to frontend optimization helped us deliver smoother interfaces.",
      author: "Pooja Choudhary",
      role: "UI/UX Lead",
      company: "DesignCraft Studios",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&auto=format&fit=crop",
      linkedin: "https://www.linkedin.com"
    },
    {
      id: 6,
      quote: "Exceptional attention to detail! Rahul transformed complex UI mockups into clean, production-ready React components effortlessly.",
      author: "Rohan Gupta",
      role: "Project Manager",
      company: "WebPulse Media",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=250&auto=format&fit=crop",
      linkedin: "https://www.linkedin.com"
    },
    {
      id: 7,
      quote: "Rahul demonstrates remarkable enthusiasm for backend engineering. His understanding of database design and Express routes is solid.",
      author: "Kavita Saini",
      role: "Backend Architect",
      company: "CloudScale Systems",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=250&auto=format&fit=crop",
      linkedin: "https://www.linkedin.com"
    },
    {
      id: 8,
      quote: "Great team player with strong communication skills. Rahul took full ownership of his deliverables and met tight deadlines consistently.",
      author: "Deepak Meena",
      role: "Product Owner",
      company: "InnovateX Labs",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=250&auto=format&fit=crop",
      linkedin: "https://www.linkedin.com"
    },
    {
      id: 9,
      quote: "His passion for learning new technologies like .NET alongside MERN makes him a versatile engineer ready for enterprise challenges.",
      author: "Sunil Rathore",
      role: "Technical Lead",
      company: "Apex Global Solutions",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=250&auto=format&fit=crop",
      linkedin: "https://www.linkedin.com"
    },
    {
      id: 10,
      quote: "A dependable developer who consistently delivers high-quality solutions with clean, maintainable, and well-structured code.",
      author: "Suman Joshi",
      role: "QA & Lead Analyst",
      company: "CoreTech Networks",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=250&auto=format&fit=crop",
      linkedin: "https://www.linkedin.com"
    }
  ];

  // Screen resize handler for responsive cards limit
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2);
      } else {
        setCardsToShow(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = testimonials.length - cardsToShow;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex >= maxIndex ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? maxIndex : prevIndex - 1));
  };

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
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

      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate slider transition with GSAP on Index Change
  useEffect(() => {
    if (sliderRef.current) {
      gsap.to(sliderRef.current, {
        x: `-${currentIndex * (100 / cardsToShow)}%`,
        duration: 0.6,
        ease: "power2.out"
      });
    }
  }, [currentIndex, cardsToShow]);

  return (
    <section 
      id="testimonials" 
      ref={sectionRef}
      className="w-full bg-[#0b0f19] text-white py-20 px-4 sm:px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">

        {/* TESTIMONIALS SECTION */}
        <div className="space-y-8">
          
          {/* Header with Navigation Controls */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div ref={headerRef} className="text-center md:text-left space-y-2">
              <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold flex items-center justify-center md:justify-start gap-2">
                <MessageSquare size={14} />
                <span>TESTIMONIALS</span>
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                What <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">People Say</span>
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm max-w-lg leading-relaxed">
                Here's what my colleagues, mentors and clients say about my work and dedication.
              </p>
            </div>

            {/* Slider Arrow Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                className="p-3 bg-[#131824] hover:bg-[#182030] border border-gray-800 hover:border-purple-500/50 rounded-xl text-gray-300 hover:text-white transition-all shadow-lg cursor-pointer hover:scale-105 active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="p-3 bg-[#131824] hover:bg-[#182030] border border-gray-800 hover:border-purple-500/50 rounded-xl text-gray-300 hover:text-white transition-all shadow-lg cursor-pointer hover:scale-105 active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Carousel Viewport Container */}
          <div className="overflow-hidden py-4 -mx-2 px-2">
            <div 
              ref={sliderRef}
              className="flex transition-transform duration-500 ease-out"
            >
              {testimonials.map((item) => (
                <div 
                  key={item.id}
                  className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
                >
                  <a 
                    href={item.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="h-full bg-[#131824]/70 border border-gray-800/80 hover:border-purple-500/50 rounded-2xl p-6 flex flex-col justify-between backdrop-blur-md shadow-xl transition-all duration-300 hover:-translate-y-1.5 group relative cursor-pointer"
                  >
                    <div className="space-y-4">
                      {/* Quote Icon, Rating Stars & LinkedIn Icon */}
                      <div className="flex items-center justify-between">
                        <Quote className="w-8 h-8 text-indigo-500/60 rotate-180" />
                        
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-purple-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill="currentColor" />
                            ))}
                          </div>
                          
                          <span className="p-1.5 bg-[#0b0f19] rounded-lg text-gray-400 group-hover:text-blue-400 group-hover:border-blue-500/40 border border-gray-800 transition-colors ml-1">
                            <svg 
                              className="w-3.5 h-3.5 fill-current" 
                              viewBox="0 0 24 24"
                            >
                              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                            </svg>
                          </span>
                        </div>
                      </div>

                      {/* Quote Text */}
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal min-h-[70px]">
                        {item.quote}
                      </p>
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-gray-800/60">
                      <img 
                        src={item.avatar} 
                        alt={item.author} 
                        className="w-12 h-12 rounded-full object-cover border border-purple-500/30 group-hover:border-purple-500/70 transition-colors flex-shrink-0"
                      />
                      <div className="flex-1 overflow-hidden">
                        <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors truncate">
                          {item.author}
                        </h4>
                        <p className="text-xs text-purple-400 font-medium truncate">{item.role}</p>
                        <p className="text-[11px] text-gray-400 truncate">{item.company}</p>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {[...Array(maxIndex + 1)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx 
                    ? 'w-8 bg-gradient-to-r from-blue-500 to-purple-500' 
                    : 'w-2 bg-gray-800 hover:bg-gray-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* CALL TO ACTION CARD */}
        <div 
          ref={ctaRef}
          className="bg-[#131824]/90 border border-indigo-500/30 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left z-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 flex-shrink-0">
              <Send size={28} className="-rotate-12" />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Let's Build Something Amazing Together! 🚀
              </h3>
              <p className="text-xs sm:text-sm text-gray-400">
                I'm currently available for freelance projects and full-time opportunities.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto z-10">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:scale-105 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 border border-indigo-400/30 transition-all duration-300 cursor-pointer"
            >
              <Mail size={15} />
              <span>Contact Me</span>
            </a>

            <a 
              href="https://docs.google.com/document/d/1lIweRHVY2r_8XYoQvojRkCOUxDj2usdNo_mhticaYK0/edit?usp=sharing" 
              target="_blank" 
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3 bg-[#0b0f19]/90 hover:bg-[#182030] text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 border border-gray-700/80 hover:border-gray-500 transition-all duration-300 cursor-pointer"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;