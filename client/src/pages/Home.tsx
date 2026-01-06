import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Mail, ExternalLink, Code2, Database, Globe } from "lucide-react";
import { SavageButton } from "@/components/SavageButton";
import { NoiseOverlay } from "@/components/NoiseOverlay";
import { useState } from "react";

import stockImage from '@assets/stock_images/nepal_community_volu_b0ee560b.jpg'

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [capabilitiesRef, capabilitiesInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [projectsRef, projectsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [contactRef, contactInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-hidden">
      <NoiseOverlay />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 mix-blend-difference">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="font-display font-bold text-2xl tracking-tighter">DALLY TECH</span>
          <a 
            href="#contact" 
            className="font-mono text-sm uppercase tracking-widest hover:underline decoration-1 underline-offset-4"
          >
            Start Project
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20"
      >
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* dark abstract geometric background */}
          <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop"
            alt="Abstract Background" 
            className="w-full h-full object-cover opacity-20 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <motion.div 
          className="relative z-10 max-w-7xl w-full"
          variants={staggerContainer}
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
        >
          <div className="space-y-2 mb-8">
            <motion.p variants={fadeInUp} className="font-mono text-zinc-400 uppercase tracking-[0.2em] text-sm md:text-base">
              Based in Nepal • Global Execution
            </motion.p>
          </div>
          
          <motion.h1 
            variants={fadeInUp}
            className="font-display text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] font-bold uppercase tracking-tighter mb-12 mix-blend-lighten"
          >
            We Can Build <br />
            <span className="text-stroke">Anything You</span> <br />
            Can Imagine
          </motion.h1>

          <motion.div variants={fadeInUp} className="max-w-xl">
            <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed mb-8">
              No limits. No excuses. Just pure, unadulterated engineering excellence.
            </p>
            <SavageButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Challenge Us
            </SavageButton>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-white to-transparent" />
        </motion.div>
      </section>

      {/* Capabilities Section */}
      <section ref={capabilitiesRef} className="py-32 px-6 border-t border-white/10 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={capabilitiesInView ? "visible" : "hidden"}
          >
            <motion.h2 variants={fadeInUp} className="font-display text-4xl md:text-6xl font-bold uppercase mb-20">
              You Name It. <span className="text-zinc-500">We Build It.</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Spotify", icon: <Database className="w-8 h-8" />, desc: "Complex Streaming Architecture" },
                { name: "YouTube", icon: <Globe className="w-8 h-8" />, desc: "High-Scale Video Processing" },
                { name: "Reddit", icon: <Code2 className="w-8 h-8" />, desc: "Real-time Social Interaction" },
                { name: "Blinkit", icon: <ArrowRight className="w-8 h-8" />, desc: "Hyper-local Logistics" },
              ].map((app, index) => (
                <motion.div 
                  key={index}
                  variants={fadeInUp}
                  className="group relative p-8 border border-white/10 hover:border-white/40 transition-colors bg-black/40 backdrop-blur-sm"
                >
                  <div className="mb-6 text-zinc-400 group-hover:text-white transition-colors">
                    {app.icon}
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-2">Clone {app.name}?</h3>
                  <p className="text-zinc-500 font-mono text-sm">Done. {app.desc}.</p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeInUp} className="mt-20 pt-10 border-t border-white/10 text-center">
              <p className="font-display text-3xl md:text-5xl font-bold leading-tight">
                "We don't just write code.<br/>
                We architect dominance."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section ref={projectsRef} className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={projectsInView ? "visible" : "hidden"}
          >
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
              <motion.h2 variants={fadeInUp} className="font-display text-4xl md:text-6xl font-bold uppercase">
                Featured Work
              </motion.h2>
              <motion.p variants={fadeInUp} className="font-mono text-zinc-500 mt-4 md:mt-0">
                // DEPLOYED IN PRODUCTION
              </motion.p>
            </div>

            <div className="grid grid-cols-1 gap-12">
              <ProjectCard 
                title="Sahayog Nepal"
                url="sahayognepal.org"
                category="Non-Profit Platform"
                image={stockImage}
              />
              <ProjectCard 
                title="DockIt"
                url="dockit.dallytech.com"
                category="SaaS Product"
                image="https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2000&auto=format&fit=crop"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="py-32 px-6 bg-white text-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent opacity-20 pointer-events-none" />
        
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={contactInView ? "visible" : "hidden"}
          >
            <motion.h2 variants={fadeInUp} className="font-display text-5xl md:text-7xl font-bold uppercase mb-8 tracking-tighter">
              Ready to <br/>Dominate?
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-xl text-zinc-600 mb-12 max-w-xl">
              Tell us what you want to build. Be ambitious. We handle the rest.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <ContactForm />
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-16 pt-8 border-t border-black/10 flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
              <div>
                <p className="font-mono text-sm uppercase tracking-widest text-zinc-500 mb-2">Email Us Direct</p>
                <a href="mailto:submission@dallytech.com" className="text-2xl font-bold hover:underline decoration-2 underline-offset-4">
                  submission@dallytech.com
                </a>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm uppercase tracking-widest text-zinc-500 mb-2">Location</p>
                <p className="text-xl font-bold">Kathmandu, Nepal</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-display font-bold text-2xl tracking-tighter">DALLY TECH</p>
          <p className="font-mono text-zinc-600 text-sm">© {new Date().getFullYear()} Dally Tech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function ProjectCard({ title, url, category, image }: { title: string, url: string, category: string, image: string }) {
  return (
    <motion.div variants={fadeInUp} className="group relative aspect-video md:aspect-[2.4/1] overflow-hidden bg-zinc-900 border border-white/10">
      <div className="absolute inset-0">
        <img src={image} alt={title} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-out grayscale group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>
      
      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end items-start">
        <span className="font-mono text-xs md:text-sm text-white/60 mb-4 px-3 py-1 border border-white/20 rounded-full backdrop-blur-md uppercase tracking-wider">
          {category}
        </span>
        <div className="w-full flex justify-between items-end">
          <h3 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-white group-hover:translate-x-2 transition-transform duration-300">
            {title}
          </h3>
          <a 
            href={`https://${url}`} 
            target="_blank" 
            rel="noreferrer"
            className="hidden md:flex items-center gap-2 font-mono text-sm hover:text-white text-zinc-400 transition-colors"
          >
            {url} <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function ContactForm() {
  return (
    <form 
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = "mailto:submission@dallytech.com";
      }} 
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="font-mono uppercase text-xs tracking-widest text-zinc-500">Name</label>
          <input 
            placeholder="Enter your name" 
            className="w-full bg-zinc-100 border-0 rounded-none h-14 px-4 text-lg focus:ring-0 focus:bg-white transition-colors text-black placeholder:text-zinc-400" 
            required
          />
        </div>
        
        <div className="space-y-2">
          <label className="font-mono uppercase text-xs tracking-widest text-zinc-500">Email</label>
          <input 
            type="email"
            placeholder="Enter your email" 
            className="w-full bg-zinc-100 border-0 rounded-none h-14 px-4 text-lg focus:ring-0 focus:bg-white transition-colors text-black placeholder:text-zinc-400" 
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="font-mono uppercase text-xs tracking-widest text-zinc-500">Project Details</label>
        <textarea 
          placeholder="Tell us what you want to build..." 
          className="w-full bg-zinc-100 border-0 rounded-none min-h-[150px] text-lg resize-none focus:ring-0 focus:bg-white transition-colors text-black placeholder:text-zinc-400 p-4" 
          required
        />
      </div>

      <div className="pt-4">
        <SavageButton 
          type="submit" 
          variant="primary" 
          className="w-full md:w-auto bg-black text-white hover:bg-zinc-900 border-transparent"
        >
          Submit Inquiry
        </SavageButton>
      </div>
    </form>
  );
}
