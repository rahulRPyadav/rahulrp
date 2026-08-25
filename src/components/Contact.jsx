import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Send, 
  CheckCircle2, 
  User, 
  FileText, 
  MessageSquare, 
  ArrowUp,
  Sparkles,
  Loader2
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Custom Inline SVG Icons
const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" clipRule="evenodd" />
  </svg>
);

const WhatsappIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const footerRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    // Yaha EmailJS ki credentials add karein
    const SERVICE_ID = "service_2a3c2mj";
    const TEMPLATE_ID = "template_m4sgrau";
    const PUBLIC_KEY = "k23EzNcUjuzwZg-_7";

    const templateParams = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_email: 'ranand.tech@gmail.com'
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        setLoading(false);
        setStatus({ type: 'success', msg: 'Thank you! Your message has been sent to ranand.tech@gmail.com.' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch((error) => {
        setLoading(false);
        setStatus({ type: 'error', msg: 'Failed to send message. Please try emailing directly to ranand.tech@gmail.com.' });
        console.error('EmailJS Error:', error);
      });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Entrance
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

      // 2. Left Column Stagger Reveal
      gsap.fromTo(
        leftColRef.current.children,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 80%",
          }
        }
      );

      // 3. Right Column (Form) Reveal
      gsap.fromTo(
        rightColRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightColRef.current,
            start: "top 80%",
          }
        }
      );

      // 4. Footer Reveal
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const defaultWhatsAppMsg = encodeURIComponent("Hi Rahul RP , I saw your portfolio and would like to connect with you!");

  const contactItems = [
    {
      icon: <Mail className="w-4 h-4 text-indigo-400" />,
      label: "Email",
      value: "ranand.tech@gmail.com",
      link: "mailto:ranand.tech@gmail.com"
    },
    {
      icon: <Phone className="w-4 h-4 text-indigo-400" />,
      label: "Phone",
      value: "+91 6367417127",
      link: "tel:+916367417127"
    },
    {
      icon: <WhatsappIcon className="w-4 h-4 text-emerald-400" />,
      label: "WhatsApp",
      value: "+91 6367417127",
      link: `https://wa.me/916367417127?text=${defaultWhatsAppMsg}`
    },
    {
      icon: <MapPin className="w-4 h-4 text-indigo-400" />,
      label: "Location",
      value: "Jaipur, Rajasthan, India",
      link: "#"
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="w-full bg-[#0b0f19] text-white py-16 px-4 sm:px-6 md:px-12 relative overflow-hidden"
    >
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        
        {/* Header */}
        <div ref={headerRef} className="text-center space-y-2">
          <p className="text-[11px] uppercase tracking-widest text-indigo-400 font-bold flex items-center justify-center gap-1.5">
            <Sparkles size={12} className="text-purple-400 animate-pulse" />
            <span>GET IN TOUCH</span>
            <Sparkles size={12} className="text-purple-400 animate-pulse" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Let's Work <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Have a project in mind, new opportunity, or just want to connect? Drop a message!
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Contact Info & Socials */}
          <div ref={leftColRef} className="lg:col-span-5 space-y-4">
            
            {/* Info Card */}
            <div className="bg-[#131824]/70 border border-gray-800/80 rounded-2xl p-5 backdrop-blur-xl shadow-xl space-y-5">
              <div>
                <h3 className="text-base font-bold text-white">Contact Information</h3>
                <div className="w-8 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-1" />
              </div>

              {/* Contact List */}
              <div className="space-y-3">
                {contactItems.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    target={item.link.startsWith('http') ? "_blank" : "_self"}
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-[#182030]/50 hover:bg-[#182030] transition-all duration-300 group border border-gray-800/80 hover:border-indigo-500/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-[#0b0f19] rounded-xl border border-gray-800 group-hover:border-indigo-500/40 group-hover:scale-105 transition-all">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-medium">{item.label}</p>
                        <p className="text-xs sm:text-sm font-semibold text-gray-200 group-hover:text-indigo-300 transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink size={13} className="text-gray-600 group-hover:text-indigo-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Social Connect Box */}
            <div className="bg-[#131824]/70 border border-gray-800/80 rounded-2xl p-4 backdrop-blur-xl flex items-center justify-between shadow-xl">
              <div>
                <h4 className="text-xs font-bold text-white">Let's Connect</h4>
                <p className="text-[10px] text-gray-400">Social media handles</p>
              </div>

              <div className="flex items-center gap-2">
                <a 
                  href="#" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2.5 bg-[#182030] hover:bg-gray-800/80 rounded-xl border border-gray-800 text-gray-300 hover:text-white hover:scale-110 hover:shadow-[0_0_12px_rgba(255,255,255,0.2)] transition-all duration-300"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/rahul-rp-yadav-657bb0257/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2.5 bg-[#182030] hover:bg-blue-600/20 rounded-xl border border-gray-800 text-gray-300 hover:text-blue-400 hover:scale-110 hover:shadow-[0_0_12px_rgba(59,130,246,0.3)] transition-all duration-300"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a 
                  href={`https://wa.me/916367417127?text=${defaultWhatsAppMsg}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-[#182030] hover:bg-emerald-600/20 rounded-xl border border-gray-800 text-gray-300 hover:text-emerald-400 hover:scale-110 hover:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all duration-300"
                >
                  <WhatsappIcon className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.instagram.com/rparpd?igsh=MWgzc2N3bng2Z2Rzcw==" 
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-[#182030] hover:bg-pink-500/20 rounded-xl border border-gray-800 text-gray-300 hover:text-pink-400 hover:scale-110 hover:shadow-[0_0_12px_rgba(236,72,153,0.3)] transition-all duration-300"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Message Form */}
          <div ref={rightColRef} className="lg:col-span-7 bg-[#131824]/70 border border-gray-800/80 rounded-2xl p-5 sm:p-7 backdrop-blur-xl shadow-xl space-y-5">
            <div>
              <h3 className="text-base font-bold text-white">Send Me a Message</h3>
              <div className="w-8 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-1" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-3.5 text-gray-500" />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#0b0f19]/80 border border-gray-800 focus:border-indigo-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.25)] rounded-xl py-2.5 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                  />
                </div>

                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-3.5 text-gray-500" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#0b0f19]/80 border border-gray-800 focus:border-indigo-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.25)] rounded-xl py-2.5 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <FileText size={15} className="absolute left-3.5 top-3.5 text-gray-500" />
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-[#0b0f19]/80 border border-gray-800 focus:border-indigo-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.25)] rounded-xl py-2.5 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div className="relative">
                <MessageSquare size={15} className="absolute left-3.5 top-3.5 text-gray-500" />
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#0b0f19]/80 border border-gray-800 focus:border-indigo-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.25)] rounded-xl py-2.5 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all duration-300 resize-none"
                />
              </div>

              {/* Status Banner */}
              {status.msg && (
                <div className={`p-3 rounded-xl text-xs font-semibold ${
                  status.type === 'success' 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                    : 'bg-red-500/10 text-red-400 border border-red-500/30'
                }`}>
                  {status.msg}
                </div>
              )}

              {/* Action Button & Disclaimer */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:scale-105 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 border border-indigo-400/30 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1.5 text-gray-400 text-[11px]">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  <span>Promised response within 24 hours!</span>
                </div>
              </div>

            </form>
          </div>

        </div>

        {/* Footer */}
        <footer ref={footerRef} className="pt-8 border-t border-gray-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                R
              </div>
              <span className="text-white font-bold text-sm tracking-wide">
                Rahul RP Yadav <span className="text-indigo-400">.</span>
              </span>
            </div>
            <span className="text-gray-600 hidden sm:inline">•</span>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Rahul RP Yadav. All rights reserved.
            </p>
          </div>

          {/* Tagline Center Quote */}
          <p className="text-xs text-gray-400 italic flex items-center gap-1.5">
            <span className="text-indigo-400 font-bold">“</span>
            Code. Learn. Build. Repeat.
            <span className="text-indigo-400 font-bold">”</span>
          </p>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="p-2.5 bg-[#131824] hover:bg-[#182030] border border-gray-800 hover:border-indigo-500/50 text-gray-300 hover:text-white rounded-full transition-all duration-300 shadow-md hover:scale-110 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={15} />
          </button>

        </footer>

      </div>
    </section>
  );
};

export default Contact;