import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  BookOpen, 
  Calendar, 
  ArrowRight, 
  Mail, 
  Lock, 
  Send,
  Code2,
  Server,
  ShieldCheck,
  Terminal,
  X
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
  const [email, setEmail] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const newsletterRef = useRef(null);
  const modalRef = useRef(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with: ${email}`);
      setEmail('');
    }
  };

  // 1. Initial Scroll Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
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

      // Blog Cards Stagger Entrance
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: "top 85%",
          }
        }
      );

      // Newsletter Subscription Card Reveal
      gsap.fromTo(
        newsletterRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: newsletterRef.current,
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 2. Modal Pop-in Animation when selectedPost changes
  useEffect(() => {
    if (selectedPost && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.85, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          ease: "back.out(1.5)",
        }
      );
    }
  }, [selectedPost]);

  const blogPosts = [
    {
      id: 1,
      category: "Web Development",
      date: "May 15, 2024",
      title: "Building Responsive Websites with React & Tailwind CSS",
      desc: "Learn how to build modern, responsive websites using React and Tailwind CSS with real-world examples.",
      fullContent: (
        <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
          <p>
            Responsive web design is no longer an option—it is a fundamental requirement. By combining React's modular structure with Tailwind CSS's utility-first approach, you can rapidly build design systems that adapt seamlessly to any device viewport.
          </p>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            1. Mobile-First Mental Model
          </h4>
          <p>
            Tailwind uses a mobile-first breakpoint system. Unprefixed utilities apply to all screen sizes, while prefixed utilities (like <code className="text-indigo-400 bg-[#0b0f19] px-1.5 py-0.5 rounded">md:</code> or <code className="text-indigo-400 bg-[#0b0f19] px-1.5 py-0.5 rounded">lg:</code>) apply only at specified breakpoints and above.
          </p>

          <div className="bg-[#0b0f19] p-3 rounded-xl font-mono text-[11px] sm:text-xs text-indigo-300 border border-gray-800 overflow-x-auto">
            <code>{`<!-- Stacked on mobile, 3-column grid on desktop -->\n<div className="grid grid-cols-1 md:grid-cols-3 gap-6">\n  <Card />\n  <Card />\n  <Card />\n</div>`}</code>
          </div>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            2. Best Practices for High Performance
          </h4>
          <ul className="list-disc list-inside space-y-1.5 text-gray-400">
            <li><strong className="text-white">Fluid Typography:</strong> Use dynamic spacing and size classes (<code className="text-indigo-300">text-base md:text-xl</code>) to keep copy readable across viewports.</li>
            <li><strong className="text-white">Container Queries:</strong> Utilize Tailwind container queries for modular components that adjust based on parent container width rather than full viewport size.</li>
            <li><strong className="text-white">Asset Optimization:</strong> Pair responsive images using HTML <code className="text-indigo-300">&lt;picture&gt;</code> elements with lazy loading to prevent layout shifts.</li>
          </ul>
        </div>
      ),
      icon: <Code2 className="w-12 h-12 text-indigo-400" />,
      badgeColor: "bg-indigo-950/60 text-indigo-300 border-indigo-500/30",
      gradient: "from-indigo-900/30 to-purple-900/10"
    },
    {
      id: 2,
      category: "Backend Development",
      date: "Apr 28, 2024",
      title: "RESTful APIs with Node.js and Express",
      desc: "A complete guide to building scalable RESTful APIs using Node.js, Express and best practices.",
      fullContent: (
        <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
          <p>
            Designing production-grade APIs requires more than just route definition. Proper architecture, error isolation, modular controllers, and standardized HTTP status codes are critical for long-term scalability.
          </p>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            1. Controller-Service Architecture
          </h4>
          <p>
            Decouple business logic from HTTP request handling. Keep route handlers lightweight by delegating database and business logic to service layers.
          </p>

          <div className="bg-[#0b0f19] p-3 rounded-xl font-mono text-[11px] sm:text-xs text-emerald-300 border border-gray-800 overflow-x-auto">
            <code>{`// Controller handling HTTP layer\nexport const getUser = async (req, res, next) => {\n  try {\n    const user = await userService.findUserById(req.params.id);\n    res.status(200).json({ success: true, data: user });\n  } catch (err) {\n    next(err); // Handled by Global Error Middleware\n  }\n};`}</code>
          </div>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            2. Crucial Security & Reliability Features
          </h4>
          <ul className="list-disc list-inside space-y-1.5 text-gray-400">
            <li><strong className="text-white">Input Validation:</strong> Always validate incoming payload schemas using packages like <code className="text-emerald-300">Joi</code> or <code className="text-emerald-300">Zod</code> before processing data.</li>
            <li><strong className="text-white">Rate Limiting:</strong> Use <code className="text-emerald-300">express-rate-limit</code> to safeguard endpoints against DDoS attacks and brute-force attempts.</li>
            <li><strong className="text-white">Centralized Error Handling:</strong> Implement a global express error-handling middleware to sanitize internal stack traces before sending responses to clients.</li>
          </ul>
        </div>
      ),
      icon: <Server className="w-12 h-12 text-emerald-400" />,
      badgeColor: "bg-emerald-950/60 text-emerald-300 border-emerald-500/30",
      gradient: "from-emerald-900/20 to-indigo-900/10"
    },
    {
      id: 3,
      category: "Web Security",
      date: "Apr 10, 2024",
      title: "JWT Authentication in MERN Stack",
      desc: "Implement secure user authentication in your MERN stack applications using JWT.",
      fullContent: (
        <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
          <p>
            Authentication is the foundation of application security. Storing JWTs in <code className="text-blue-300 bg-[#0b0f19] px-1 py-0.5 rounded">localStorage</code> leaves your application vulnerable to Cross-Site Scripting (XSS) attacks. The industry standard approach is using secure, HTTP-only Cookies.
          </p>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            1. Access Token vs Refresh Token Pattern
          </h4>
          <p>
            Keep Access Tokens short-lived (e.g., 15 minutes) and store Refresh Tokens in encrypted <code className="text-blue-300">HttpOnly</code> cookies to enable seamless, background session renewal.
          </p>

          <div className="bg-[#0b0f19] p-3 rounded-xl font-mono text-[11px] sm:text-xs text-blue-300 border border-gray-800 overflow-x-auto">
            <code>{`// Setting secure HttpOnly Cookie in Express\nres.cookie('refreshToken', token, {\n  httpOnly: true,\n  secure: process.env.NODE_ENV === 'production',\n  sameSite: 'strict',\n  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 Days\n});`}</code>
          </div>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            2. Express Auth Middleware
          </h4>
          <p className="text-gray-400">
            Create custom route guards that extract Bearer tokens from incoming authorization headers, verify their signatures using <code className="text-blue-300">jsonwebtoken</code>, and append user metadata directly onto <code className="text-blue-300">req.user</code>.
          </p>
        </div>
      ),
      icon: <ShieldCheck className="w-12 h-12 text-blue-400" />,
      badgeColor: "bg-blue-950/60 text-blue-300 border-blue-500/30",
      gradient: "from-blue-900/30 to-purple-900/10"
    },
    {
      id: 4,
      category: "Career",
      date: "Mar 25, 2024",
      title: "How I Started My Journey as a MERN Stack Developer",
      desc: "My journey, learnings, challenges and tips for students who want to start their career in web development.",
      fullContent: (
        <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
          <p>
            Transitioning from academic computer science concepts to industry-ready full-stack engineering requires a structured learning roadmap and consistent building habit.
          </p>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            1. Core Roadmap Strategy
          </h4>
          <ul className="list-disc list-inside space-y-1.5 text-gray-400">
            <li><strong className="text-white">Master JavaScript First:</strong> Understand ES6+, Async/Await, Event Loop, Closures, and Promises deeply before jumping into React or Node.</li>
            <li><strong className="text-white">Build End-to-End Applications:</strong> Avoid tutorial hell by building complete MERN projects with full CRUD operations, authentication, and state management.</li>
            <li><strong className="text-white">Git & Version Control:</strong> Learn how to write clean commit messages, handle git branches, and manage PR reviews effectively.</li>
          </ul>

          <h4 className="text-base font-bold text-white pt-2 border-b border-gray-800 pb-1">
            2. Continuous Growth
          </h4>
          <p className="text-gray-400">
            Expand beyond standard stack boundaries. Learning ecosystems like C# & .NET alongside JavaScript gives you a broader perspective on enterprise architectures, strongly typed languages, and performance optimization.
          </p>
        </div>
      ),
      icon: <Terminal className="w-12 h-12 text-purple-400" />,
      badgeColor: "bg-purple-950/60 text-purple-300 border-purple-500/30",
      gradient: "from-purple-900/30 to-pink-900/10"
    }
  ];

  return (
    <section 
      id="blog" 
      ref={sectionRef}
      className="w-full bg-[#0b0f19] text-white py-20 px-4 sm:px-6 md:px-12 relative overflow-hidden"
    >
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Header */}
        <div ref={headerRef} className="text-center space-y-3">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold flex items-center justify-center gap-2">
            <BookOpen size={14} />
            <span>MY BLOG</span>
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Latest <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Articles</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            I love sharing my knowledge and experience about web development, programming, and technology.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, index) => (
            <div 
              key={post.id} 
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-[#131824]/70 border border-gray-800/80 hover:border-indigo-500/40 rounded-2xl overflow-hidden flex flex-col justify-between backdrop-blur-md shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div>
                {/* Top Banner / Graphic Placeholder */}
                <div className={`w-full h-44 bg-gradient-to-br ${post.gradient} border-b border-gray-800/80 flex items-center justify-center p-6 relative overflow-hidden group-hover:scale-105 transition-transform duration-500`}>
                  <div className="p-4 bg-[#0b0f19]/80 border border-gray-800 rounded-2xl backdrop-blur-md shadow-lg group-hover:border-indigo-500/50 transition-colors">
                    {post.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  {/* Category & Date */}
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={`px-2.5 py-0.5 rounded-full border font-medium ${post.badgeColor}`}>
                      {post.category}
                    </span>
                    <span className="text-gray-400 flex items-center gap-1">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                    {post.desc}
                  </p>
                </div>
              </div>

              {/* Read More Link (Triggers Modal) */}
              <div className="p-5 pt-0">
                <button 
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-all cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Articles Button */}
        <div className="flex justify-center">
          <a
            href="#blog"
            className="px-6 py-3 bg-[#131824] hover:bg-[#182030] border border-indigo-500/30 hover:border-indigo-500/60 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <BookOpen size={15} className="text-indigo-400" />
            <span>View All Articles</span>
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Stay Updated / Newsletter Subscription Card */}
        <div 
          ref={newsletterRef}
          className="bg-[#131824]/80 border border-gray-800/80 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left Side: Graphic & Heading */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-600/30 flex-shrink-0">
              <Mail size={36} />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Stay Updated
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Subscribe to my newsletter and get the latest articles, tutorials and tech updates straight to your inbox.
              </p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-6 space-y-3">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative w-full">
                <Mail size={16} className="absolute left-4 top-3.5 text-gray-500" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0b0f19]/90 border border-gray-800 focus:border-indigo-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.25)] rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:scale-105 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 border border-indigo-400/30 transition-all duration-300 flex-shrink-0 cursor-pointer"
              >
                <span>Subscribe</span>
                <Send size={14} />
              </button>
            </form>

            <p className="text-[11px] text-gray-500 flex items-center justify-center sm:justify-start gap-1.5">
              <Lock size={12} className="text-gray-400" />
              <span>No spam. Unsubscribe anytime.</span>
            </p>
          </div>
        </div>

      </div>

      {/* Glassmorphic Modal Popup for Read More */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300">
          
          {/* Backdrop Click to Close */}
          <div 
            className="absolute inset-0" 
            onClick={() => setSelectedPost(null)} 
          />

          {/* Modal Container */}
          <div 
            ref={modalRef}
            className="bg-[#131824] border border-gray-800/90 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative z-10 shadow-2xl backdrop-blur-xl max-h-[85vh] overflow-y-auto"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-800">
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${selectedPost.badgeColor}`}>
                {selectedPost.category}
              </span>
              
              <button 
                onClick={() => setSelectedPost(null)}
                className="p-2 bg-[#182030] hover:bg-gray-800 text-gray-400 hover:text-white rounded-xl transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Date & Title */}
            <div className="space-y-2">
              <p className="text-xs text-gray-400 flex items-center gap-1.5">
                <Calendar size={13} className="text-indigo-400" />
                <span>{selectedPost.date}</span>
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                {selectedPost.title}
              </h3>
            </div>

            {/* Content Body */}
            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-gray-800/80 pt-4">
              <p className="font-semibold text-indigo-300 bg-indigo-950/40 p-4 rounded-xl border border-indigo-500/20">
                {selectedPost.desc}
              </p>
              <div className="text-gray-300">
                {selectedPost.fullContent}
              </div>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-gray-800 flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs rounded-xl shadow-md hover:scale-105 transition-all cursor-pointer"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default Blog;