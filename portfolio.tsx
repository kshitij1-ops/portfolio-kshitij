import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, ChevronUp, Sun, Moon, ArrowRight, FileText, Briefcase, Award, Code, User, Linkedin, Instagram, ExternalLink, BookOpen, TrendingUp, Users } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: "Perception is Infrastructure",
    category: "Brand Strategy",
    image: "WhatsApp Image 2026-06-21 at 12.47.43.jpeg",
    description: "An analytical deep dive into how brands engineer belief and perception, published by Avadeti.",
    skills: ["Brand Strategy", "Content Writing", "Market Psychology"]
  },
  {
    id: 2,
    title: "Call Me Bae Season 2 Facts",
    category: "Media Review",
    image: "WhatsApp Image 2026-06-21 at 12.47.41 (1).jpeg",
    description: "A comprehensive breakdown of the renewal status and facts regarding the Amazon Prime series.",
    skills: ["Content Creation", "Entertainment Writing"]
  },
  {
    id: 3,
    title: "Bloodhounds Season 2 Review",
    category: "Media Review",
    image: "WhatsApp Image 2026-06-21 at 12.47.40.jpeg",
    description: "In-depth review of the high-octane Netflix thriller, analyzing narrative impact.",
    skills: ["Copywriting", "Analytical Writing"]
  },
  {
    id: 4,
    title: "Business Consultation Solutions",
    category: "Strategic Consulting",
    image: "WhatsApp Image 2026-06-21 at 12.47.42.jpeg",
    description: "Tailored business consulting solutions designed for maximum corporate impact and growth.",
    skills: ["Business Consulting", "Strategy", "Corporate Growth"]
  },
  {
    id: 5,
    title: "Unified Consortium Strategy",
    category: "Global Alliances",
    image: "WhatsApp Image 2026-06-21 at 12.47.42 (1).jpeg",
    description: "Architecting high-stakes connectivity and global alliances for multi-sector governance.",
    skills: ["Networking", "Global Alliances", "Governance"]
  },
  {
    id: 6,
    title: "Narrative Intelligence Manifesto",
    category: "Brand Strategy",
    image: "WhatsApp Image 2026-06-21 at 12.47.41 (2).jpeg",
    description: "A deep dive into narrative intelligence, decoding stories that shape the world.",
    skills: ["Content Strategy", "Communication", "Brand Positioning"]
  }
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isDarkMode ? 'bg-slate-950/80' : 'bg-white/80'} backdrop-blur-md border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tight">KB<span className="text-blue-500">.</span></span>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-slate-700/20">
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Kshitij Balodhi</h1>
        <p className="text-xl md:text-2xl text-blue-500 font-medium mb-8">Content Writer | Marketing Professional | Client Coordinator</p>
        <p className="max-w-2xl text-lg opacity-80 mb-10 leading-relaxed">
          Helping brands grow through compelling content, strategic marketing, and strong client relationships. Results-driven professional combining analytical thinking with creative communication.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#work" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center shadow-lg shadow-blue-900/20">
            View My Work <ArrowRight className="ml-2 w-4 h-4" />
          </a>
          <a href="Kshitij_Resume_Formal (1).docx" className="px-6 py-3 border border-slate-700 rounded-lg hover:bg-slate-800 transition">Download Resume</a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <img src="WhatsApp Image 2026-06-21 at 12.41.05.jpeg" alt="Kshitij Balodhi" className="rounded-2xl shadow-2xl relative z-10" />
          <div className="absolute inset-0 bg-blue-500/20 rounded-2xl -rotate-3 group-hover:rotate-0 transition-transform duration-300"></div>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className="opacity-80 mb-6 leading-relaxed">
            As a Zoology Honours student, I combine a strong foundation in analytical thinking with a passion for creative communication. I specialize in driving measurable results through strategic content writing, digital marketing, and client coordination. My leadership and organizational skills have been sharpened through various extracurricular roles, allowing me to manage complex projects with professional ease.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border rounded-xl border-slate-800 bg-slate-900/50">
              <BookOpen className="w-6 h-6 text-blue-500 mb-2" />
              <p className="font-bold text-sm">Strategic Mindset</p>
            </div>
            <div className="p-4 border rounded-xl border-slate-800 bg-slate-900/50">
              <TrendingUp className="w-6 h-6 text-blue-500 mb-2" />
              <p className="font-bold text-sm">Results Focused</p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Showcase */}
      <section id="work" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured Work & Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map(project => (
            <div key={project.id} className={`rounded-xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 ${isDarkMode ? 'border-slate-800 bg-slate-900 hover:border-blue-500/50' : 'border-slate-200 bg-white hover:border-blue-400'}`}>
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <span className="text-xs font-bold text-blue-500 uppercase tracking-wider">{project.category}</span>
                <h3 className="font-bold text-lg mt-2 mb-2">{project.title}</h3>
                <p className="text-sm opacity-70 mb-4 h-16 overflow-hidden">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.slice(0, 2).map(s => <span key={s} className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-xs">{s}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Hire Me */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Why Collaborate With Me?</h2>
          <p className="text-xl mb-12 opacity-90 italic">"I bring together creativity, business understanding, communication skills, and execution capability to help organizations achieve meaningful growth and lasting impact."</p>
          <div className="grid sm:grid-cols-2 gap-6 text-left">
            {["Strong Communication", "Professional Content Expertise", "Marketing & Sales Insight", "Strategic & Analytical Mindset"].map(item => (
              <div key={item} className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg">
                <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500">✓</div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Get In Touch</h2>
        <div className="max-w-lg mx-auto p-10 rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
          <div className="flex flex-col gap-8 items-center">
            <a href="mailto:Kshitijbalodhi1@gmail.com" className="flex items-center gap-4 text-lg hover:text-blue-400 transition">
              <Mail className="w-6 h-6 text-blue-500" /> Kshitijbalodhi1@gmail.com
            </a>
            <a href="tel:+917906956276" className="flex items-center gap-4 text-lg hover:text-blue-400 transition">
              <Phone className="w-6 h-6 text-blue-500" /> +91 7906956276
            </a>
            <div className="flex items-center gap-4 text-lg">
              <MapPin className="w-6 h-6 text-blue-500" /> New Delhi, India
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center border-t border-slate-800 text-sm opacity-60">
        &copy; {new Date().getFullYear()} Kshitij Balodhi. All rights reserved.
      </footer>

      {showScrollTop && (
        <button onClick={scrollToTop} className="fixed bottom-8 right-8 p-3 bg-blue-600 rounded-full shadow-lg transition-all hover:scale-110">
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}