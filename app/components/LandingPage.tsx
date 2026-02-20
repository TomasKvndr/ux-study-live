import React from 'react';
import { motion } from 'motion/react';
import { UserPersona } from './UserPersona';
import svgPaths from "../../imports/svg-00ipd6nitr";

// Image Imports - REPLACE FILES IN src/assets/ WITH YOUR OWN IMAGES
import imgHeroLandingImg1 from "../../assets/hero-landing.png";
import imgFrame628409 from "../../assets/frame-628409.png";
import imgScreenshot20260219At1317501 from "../../assets/screenshot-overview.png";
import img2341XShotsSo1 from "../../assets/audit-old-1.png";
import imgRectangle4949 from "../../assets/moodboard-1.png";
import imgRectangle4950 from "../../assets/moodboard-2.png";
import imgRectangle4951 from "../../assets/moodboard-3.png";
import imgRectangle4952 from "../../assets/moodboard-4.png";
import imgImage158 from "../../assets/grid-system.png";
import imgImage160 from "../../assets/tokens-1.png";
import imgImage159 from "../../assets/tokens-2.png";
import imgImage161 from "../../assets/components-bg.png";
import imgImage162 from "../../assets/component-1.png";
import imgImage163 from "../../assets/component-2.png";
import imgImage164 from "../../assets/component-3.png";
import imgImage165 from "../../assets/component-4.png";
import imgRectangle4953 from "../../assets/result-1.png";
import img2321XShotsSo1 from "../../assets/mobile-view-1.png";
import imgRectangle4948 from "../../assets/result-2.png";
import imgRectangle4954 from "../../assets/result-3.png";
import imgRectangle4955 from "../../assets/result-4.png";
import img3941XShotsSo1 from "../../assets/comparison-new.png";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const hoverScale = {
  whileHover: { scale: 1.02, transition: { duration: 0.2 } }
};

const SectionDivider = () => (
  <div className="w-full h-px bg-gradient-to-r from-[#121212] via-[#dabd8b] to-[#121212] opacity-50 my-12" />
);

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#121212] text-[#f5f5f5] font-['Lexend'] overflow-x-hidden">
      
      {/* Hero Section */}
      <div className="relative w-full h-[688px] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={imgHeroLandingImg1} 
            alt="Hero Background" 
            className="w-full h-full object-cover object-top opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#121212] via-[#121212]/20 to-transparent" />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center"
        >
          <h1 className="font-extralight text-[60px] md:text-[80px] leading-tight max-w-4xl text-[#f5f5f5]">
            PrimeClinic.sk Redesign Case study
          </h1>
          <p className="font-light text-[24px] md:text-[28px] mt-6 text-[#f1f0f0]">
            by Tomáš Kováčik
          </p>
        </motion.div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col gap-32">

        {/* Highlight Card */}
        <motion.div 
          {...fadeInUp}
          className="relative bg-[#121212] rounded-[20px] p-10 md:p-20 flex flex-col items-center text-center gap-10 border border-white/5"
        >
             {/* Glow Effect */}
            <div className="absolute top-[-300px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#DABD8B] opacity-10 blur-[125px] rounded-full pointer-events-none" />
            
            <div className="w-[100px] h-[100px] rounded-full overflow-hidden border border-white/10 relative z-10">
               <img src={imgFrame628409} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            
            <h2 className="text-[24px] md:text-[40px] font-medium leading-normal max-w-4xl relative z-10">
                Website redesign for a premium aesthetic clinic with a focus on conversion, luxurious visuals, and responsiveness for a modern clientele.
            </h2>
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#dabd8b] to-transparent" />
        </motion.div>

        {/* Project Overview Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-20 p-8 md:p-12 rounded-2xl overflow-hidden border border-white/5 bg-[#1e1e1e]/30 backdrop-blur-sm">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
             <img src={imgScreenshot20260219At1317501} alt="Background" className="w-full h-full object-cover opacity-20 blur-sm" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent" />
          </div>

          {/* Left: Role, Focus, Tools, Duration */}
          <motion.div {...fadeInUp} className="relative z-10 flex flex-col gap-8">
            <h3 className="text-[40px] font-extralight mb-8 border-b border-[#dabd8b] pb-4 inline-block">Overview</h3>
            
            <div className="space-y-6">
                {[
                    { label: "Role", items: ["UI/UX design", "User Interview", "Testing"] },
                    { label: "Focus", items: ["Visual hierarchy", "Responsive adaptation", "Conversion optimization"] },
                    { label: "Tools", items: ["Figma (Variables, Components, Auto-layout)", "User Interview", "Testing"] },
                    { label: "Duration", items: ["Dec.2025 - Jan.2026", "(2 months in total)"] }
                ].map((row, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row md:items-start gap-4 border-b border-white/10 pb-6">
                        <span className="text-[16px] text-[#f5f5f5] w-24 font-normal">{row.label}</span>
                        <div className="flex flex-col gap-2">
                            {row.items.map((item, i) => (
                                <span key={i} className="text-[14px] text-[#9f9f9f] font-extralight">{item}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div {...fadeInUp} className="relative z-10 flex flex-row justify-between items-center gap-4">
             <div className="flex flex-col gap-2">
                 <span className="text-[18px] font-extralight text-[#f5f5f5]">Iteration</span>
                 <span className="text-[60px] md:text-[80px] font-medium text-[#f1f0f0]">4</span>
             </div>
             <div className="flex flex-col gap-2">
                 <span className="text-[18px] font-extralight text-[#f5f5f5]">UI Pages</span>
                 <span className="text-[60px] md:text-[80px] font-medium text-[#f1f0f0]">21</span>
             </div>
             <div className="flex flex-col gap-2">
                 <span className="text-[18px] font-extralight text-[#f5f5f5]">Testing</span>
                 <span className="text-[60px] md:text-[80px] font-medium text-[#f1f0f0]">1</span>
             </div>
          </motion.div>
        </div>

        {/* Screenshot Section */}
        <motion.div {...fadeInUp} className="relative w-full rounded-2xl overflow-hidden shadow-2xl">
            
            
        </motion.div>

        {/* The Challenge */}
        <motion.div 
            {...fadeInUp}
            whileHover={{ scale: 1.01 }}
            className="bg-[#1e1e1e] rounded-[20px] p-16 flex flex-col items-center text-center gap-8 relative overflow-hidden shadow-2xl"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ffbd12] to-transparent" />
            
            <div className="flex flex-col items-center gap-4">
                 <div className="w-14 h-14 bg-[#FFBD12]/10 rounded-full flex items-center justify-center border border-[#FFBD12]">
                    <svg width="24" height="24" viewBox="0 0 56 56" fill="none">
                        <path d={svgPaths.p1ede600} fill="#FFBD12" fillOpacity="0.3"/>
                        <path d={svgPaths.p1e8222a0} fill="#FFBD12"/>
                    </svg>
                 </div>
                 <span className="text-[#9f9f9f] text-[20px] font-medium tracking-widest">THE CHALLENGE</span>
            </div>
            
            <h2 className="text-[40px] md:text-[50px] font-semibold text-[#f1f0f0] uppercase tracking-wide">
                TRUST AND EFFICIENCY
            </h2>
        </motion.div>

        {/* Audit & Discovery */}
        <motion.div {...fadeInUp} className="flex flex-col items-center text-center gap-6">
            <div className="bg-[#353535] w-8 h-8 rounded-full flex items-center justify-center text-[#f5f5f5] font-medium text-[20px]">1</div>
            <h2 className="text-[40px] font-extralight text-[#f5f5f5]">Audit & Discovery</h2>
            <p className="text-[16px] text-[#c9c9c9] max-w-2xl font-extralight leading-relaxed">
                The project initiated with a discovery session to align business goals with user needs. We conducted a visual audit of the existing website to identify critical friction points and defined a strategy to elevate the brand from 'Standard Medical' to 'Premium Aesthetic'.
            </p>
        </motion.div>

        {/* Pain Points Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left Image */}
             <motion.div {...fadeInUp} className="bg-[#2b2b2b]/50 rounded-[24px] overflow-hidden shadow-lg h-full">
                 <img src={img2341XShotsSo1} alt="Audit" className="w-full h-full object-cover" />
             </motion.div>

             {/* Right Cards */}
             <div className="flex flex-col gap-6 justify-center">
                {[
                    {
                        title: "Outdated Visuals.",
                        desc: "The visual design from 2010 failed to communicate the premium nature of the clinic, reducing credibility.",
                        paths: [{ d: svgPaths.pd09e000, fill: true }],
                        color: "#FF9B9B"
                    },
                    {
                        title: "Low usability.",
                        desc: "Unclear pricing tables and low visibility of Call-to-Action buttons resulted in a confusing booking journey.",
                        paths: [{ d: svgPaths.p319d9f00, fill: true }],
                        color: "#FF9B9B"
                    },
                    {
                        title: "Non responsive layout.",
                        desc: "Critical content (tables, navigation) was broken on mobile devices, frustrating users coming from Instagram ads.",
                        paths: [{ d: svgPaths.p259d5780, stroke: true }],
                        color: "#FF9B9B"
                    }
                ].map((item, idx) => (
                    <motion.div 
                        key={idx}
                        variants={hoverScale}
                        whileHover="whileHover"
                        initial="initial"
                        whileInView="whileInView"
                        className="bg-[#2b2b2b] rounded-lg p-6 flex gap-4 items-start border border-transparent hover:border-white/10 transition-colors"
                    >
                         <div className="w-8 h-8 flex-shrink-0">
                            <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                                {item.paths.map((p, i) => (
                                    <path 
                                        key={i} 
                                        d={p.d} 
                                        fill={p.fill ? item.color : "none"} 
                                        stroke={p.stroke ? item.color : "none"}
                                        strokeWidth={p.stroke ? "2" : "0"}
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                    />
                                ))}
                            </svg>
                         </div>
                         <p className="text-[16px] font-extralight text-[#f5f5f5]">
                             <span className="font-medium">{item.title} </span>
                             {item.desc}
                         </p>
                    </motion.div>
                ))}
             </div>
        </div>

        {/* Defining Direction */}
        <motion.div {...fadeInUp} className="flex flex-col items-center text-center gap-6 mt-20">
            <div className="bg-[#353535] w-8 h-8 rounded-full flex items-center justify-center text-[#f5f5f5] font-medium text-[20px]">2</div>
            <h2 className="text-[40px] font-extralight text-[#f5f5f5]">Defining the Direction</h2>
            <p className="text-[16px] text-[#c9c9c9] max-w-2xl font-extralight leading-relaxed">
                The client requested a move away from a sterile 'medical' look towards a 'high-end fashion' aesthetic that would appeal to a high-end Instagram clientele.
            </p>
        </motion.div>

        {/* Direction Cards Grid */}
        <div className="flex flex-col gap-16">
            <motion.div {...fadeInUp} className="flex flex-col gap-8 w-full">
                 <div className="grid grid-cols-2 gap-8">
                     <div className="bg-[#1e1e1e] rounded-lg overflow-hidden flex items-center justify-center">
                        <img src={imgRectangle4949} className="w-full h-64 object-contain" alt="Moodboard 1" />
                     </div>
                     <div className="bg-[#1e1e1e] rounded-lg overflow-hidden">
                        <img src={imgRectangle4950} className="w-full h-80 object-cover" alt="Moodboard 2" />
                     </div>
                 </div>
                 <div className="grid grid-cols-2 gap-8">
                      <div className="bg-[#1e1e1e] rounded-lg overflow-hidden flex items-center justify-center">
                          <img src={imgRectangle4951} className="w-full h-64 object-contain" alt="Moodboard 3" />
                      </div>
                      <div className="bg-[#1e1e1e] rounded-lg overflow-hidden flex items-center justify-center">
                          <img src={imgRectangle4952} className="w-full h-96 object-contain" alt="Moodboard 4" />
                      </div>
                 </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                    {
                        title: "Editorial Imagery.",
                        desc: "Focus on large-scale, high-fidelity photography in the Hero section to evoke immediate emotion and mimic the feel of a high-end fashion magazine.",
                        iconPath: svgPaths.pa79eb00,
                        color: "#02B82F"
                    },
                    {
                        title: "Geometric precision.",
                        desc: "Zero border-radius on cards and buttons. Sharp edges communicate surgical precision and modern elegance.",
                        iconPath: svgPaths.p33162000,
                        color: "#02B82F"
                    },
                    {
                        title: "Minimalist structure.",
                        desc: "Heavy use of whitespace and negative space to let the content breathe, reinforcing the feeling of exclusivity and luxury.",
                        iconPath: svgPaths.pc1259e0,
                        color: "#02B82F"
                    }
                ].map((item, idx) => (
                    <motion.div 
                        key={idx}
                        variants={hoverScale}
                        whileHover="whileHover"
                        className="bg-[#2b2b2b] rounded-lg p-6 flex flex-col gap-4 items-start border border-transparent hover:border-[#02B82F]/30 transition-colors h-full"
                    >
                         <div className="w-10 h-10 flex-shrink-0">
                            <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                                <path d={item.iconPath} stroke={item.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                         </div>
                         <p className="text-[16px] font-extralight text-[#f5f5f5]">
                             <span className="font-medium block mb-2">{item.title}</span>
                             {item.desc}
                         </p>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* User Persona */}
        <UserPersona />

        {/* Design Goal */}
        <motion.div 
            {...fadeInUp}
            whileHover={{ scale: 1.01 }}
            className="bg-[#1e1e1e] rounded-[20px] p-16 flex flex-col items-center text-center gap-8 relative overflow-hidden shadow-2xl mt-20"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C082FF] to-transparent" />
            
            <div className="flex flex-col items-center gap-4">
                 <div className="w-14 h-14 bg-[#C082FF]/10 rounded-full flex items-center justify-center border border-[#C082FF]">
                     {/* Using Target Icon as SVG */}
                    <svg width="24" height="24" viewBox="0 0 56 56" fill="none">
                         <path d={svgPaths.p19fc4500} fill="#C082FF" fillOpacity="0.3"/>
                         <path d={svgPaths.p35554380} stroke="#C082FF" strokeWidth="2"/>
                    </svg>
                 </div>
                 <span className="text-[#9f9f9f] text-[20px] font-medium tracking-widest">THE DESIGN GOAL</span>
            </div>
            
            <h2 className="text-[32px] md:text-[40px] font-semibold text-[#f5f5f5] uppercase tracking-wide max-w-5xl leading-tight">
                CREATE A <span className="text-[#C082FF]">HIGH-FIDELITY</span> VISUAL LANGUAGE TO REFLECT THE <span className="text-[#C082FF]">CLINIC'S QUALITY</span> IN A <span className="text-[#C082FF]">SOPHISTICATED</span> AND <span className="text-[#C082FF]">ACCESSIBLE</span> WAY.
            </h2>
        </motion.div>

        {/* Visual Identity System */}
        <div className="mt-20">
            <motion.h2 {...fadeInUp} className="text-[40px] font-extralight text-center mb-10">Visual identity system</motion.h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Typography */}
                <motion.div {...fadeInUp} className="bg-[#202020] rounded-[16px] p-8 flex flex-col items-center border border-[#C082FF]/20 min-h-[400px]">
                    <h3 className="text-[24px] uppercase tracking-widest mb-12">Typography</h3>
                    <div className="flex flex-col gap-12 items-center">
                        <div className="text-center">
                            <span className="font-['Cormorant_Garamond'] text-[60px] block leading-none">Aa</span>
                            <span className="text-[#C082FF] text-[14px]">Cormorant Garamond (Headings)</span>
                        </div>
                        <div className="text-center">
                            <span className="font-['Montserrat'] text-[60px] block leading-none font-normal">Aa</span>
                            <span className="text-[#C082FF] text-[14px]">Montserrat (Body)</span>
                        </div>
                    </div>
                </motion.div>

                {/* Colors */}
                <motion.div {...fadeInUp} className="bg-[#202020] rounded-[16px] p-8 flex flex-col items-center border border-[#C082FF]/20 min-h-[400px]">
                    <h3 className="text-[24px] uppercase tracking-widest mb-12">Colors</h3>
                    <div className="grid grid-cols-2 gap-6 w-full max-w-[200px]">
                        {[
                            { color: "#DABD8B", name: "Primary", hex: "#DABD8B" },
                            { color: "#0A0A0A", name: "Heading", hex: "#0A0A0A" },
                            { color: "#F7F7F7", name: "Background", hex: "#F7F7F7", light: true },
                            { color: "#2A2A29", name: "Body", hex: "#2A2A29" }
                        ].map((c, i) => (
                            <div key={i} className="flex flex-col items-center gap-2">
                                <div className={`w-16 h-12 rounded-full shadow-lg ${c.light ? 'border border-gray-200' : ''}`} style={{ backgroundColor: c.color }} />
                                <span className="font-serif text-[14px]">{c.name}</span>
                                <span className="text-[#C082FF] text-[12px] uppercase">{c.hex}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Grid System */}
                <motion.div {...fadeInUp} className="bg-[#202020] rounded-[16px] p-8 flex flex-col items-center border border-[#C082FF]/20 min-h-[400px]">
                    <h3 className="text-[24px] uppercase tracking-widest mb-8">Grid System</h3>
                    <div className="relative w-full h-[200px] mb-4">
                         <img src={imgImage158} className="w-full h-full object-contain" alt="Grid" />
                    </div>
                    <div className="text-center">
                        <p className="text-[14px] font-medium"><span className="text-[#C082FF]">8pt</span> Grid System:</p>
                        <p className="text-[14px] text-[#c7c7c7] mt-2">
                            <span className="text-[#C082FF]">12 Cols</span> Desktop / <span className="text-[#C082FF]">8 Cols</span> Tablet / <span className="text-[#C082FF]">4 Cols</span> Mobile
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>

        {/* Scalable Architecture */}
        <motion.div {...fadeInUp} className="mt-20">
             <div className="text-center mb-10">
                 <h2 className="text-[40px] font-extralight text-[#f5f5f5] mb-4">Scalable architecture</h2>
                 <p className="text-[16px] tracking-widest uppercase">Token-Based Color Architecture</p>
             </div>
             
             <div className="flex gap-8 overflow-x-auto pb-8">
                 <img src={imgImage160} className="w-full max-w-xl rounded-lg" alt="Tokens 1" />
                 <img src={imgImage159} className="w-full max-w-xl rounded-lg" alt="Tokens 2" />
             </div>

             <div className="bg-[#2b2b2b] rounded-lg p-6 mt-8 flex items-center gap-6 max-w-4xl mx-auto">
                 <div className="w-10 h-10 flex-shrink-0">
                    <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                         <path d={svgPaths.p3688a280} fill="#02B82F" />
                    </svg>
                 </div>
                 <p className="text-[14px] font-light leading-relaxed">
                    I implemented a multi-tier variable structure to ensure scalability. Instead of using raw hex codes, I established a Primitive Collection (Base Palette) mapped to Semantic Aliases (Usage Context). This abstraction layer simplifies developer handoff and prepares the system for future Dark Mode implementation.
                 </p>
             </div>
        </motion.div>

        {/* Component Library */}
        <motion.div {...fadeInUp} className="mt-20 relative">
             <div className="text-center mb-10">
                 <p className="text-[16px] tracking-widest uppercase">Component Library & Interactive component sets</p>
             </div>
             
             <div className="relative h-[600px] w-full bg-[#121212] overflow-hidden rounded-2xl border border-white/5">
                <img src={imgImage161} className="absolute top-0 left-0 w-full h-full object-cover opacity-20" alt="Background Components" />
                
                {/* Floating Components */}
                <motion.img 
                    style={{ y: -20 }} animate={{ y: 20 }} transition={{ repeat: Infinity, repeatType: "mirror", duration: 4 }}
                    src={imgImage162} className="absolute top-[20%] right-[10%] w-[300px] rounded-lg shadow-2xl" alt="Component 1" 
                />
                <motion.img 
                    style={{ y: 20 }} animate={{ y: -20 }} transition={{ repeat: Infinity, repeatType: "mirror", duration: 5 }}
                    src={imgImage163} className="absolute top-[20%] left-[10%] w-[400px] rounded-lg shadow-2xl" alt="Component 2" 
                />
                <motion.img 
                    style={{ y: 10 }} animate={{ y: -10 }} transition={{ repeat: Infinity, repeatType: "mirror", duration: 3 }}
                    src={imgImage164} className="absolute bottom-[20%] left-[15%] w-[300px] rounded-lg shadow-2xl" alt="Component 3" 
                />
             </div>

             <div className="bg-[#2b2b2b] rounded-lg p-6 mt-8 flex items-center gap-6 max-w-4xl mx-auto z-10 relative">
                 <div className="w-10 h-10 flex-shrink-0">
                    <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                         <path d={svgPaths.p34568d00} stroke="#02B82F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                 </div>
                 <p className="text-[14px] font-light leading-relaxed">
                    Components are built with atomic design principles using Auto Layout. I defined clear properties (State, Size, Icon) to create a flexible UI kit that reduces design debt and speeds up prototyping.
                 </p>
             </div>
        </motion.div>

        {/* The Result */}
        <div className="mt-32">
             <motion.div {...fadeInUp} className="text-center mb-16">
                 <h2 className="text-[40px] font-extralight text-[#f5f5f5]">The result</h2>
                 <h3 className="text-[60px] md:text-[80px] font-extralight text-[#f1f0f0] mt-4">Immersive Brand Experience</h3>
             </motion.div>

             <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden p-8 md:p-16">
                 {/* Main Mockup */}
                 <div className="flex justify-center mb-16">
                     <img src={imgFrame628409} alt="Main Mockup" className="w-full max-w-4xl rounded-lg shadow-2xl" />
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                     <motion.div whileHover={{ y: -10 }} className="rounded-2xl overflow-hidden">
                        <img src={imgRectangle4953} className="w-full h-auto" alt="Result 1" />
                     </motion.div>
                     <motion.div whileHover={{ y: -10 }} className="rounded-2xl overflow-hidden mt-12">
                                                 <div className="flex flex-col gap-4 items-center">
                             <img src={img2321XShotsSo1} className="w-[70%] h-auto rounded-lg shadow-lg" alt="Mobile View 1" />
                             <img src={imgRectangle4948} className="w-[70%] h-auto rounded-lg shadow-lg" alt="Result 2" />
                         </div>
                     </motion.div>
                 </div>

                 {/* Key Takeaways */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="p-6 border-t border-white/20">
                         <h4 className="text-[18px] font-bold text-[#c9c9c9] mb-2">High-End Aesthetic:</h4>
                         <p className="text-[18px] font-light text-[#c9c9c9]">Shift from cluttered elements to a clean, editorial layout that reflects the premium quality of the clinic.</p>
                     </div>
                     <div className="p-6 border-t border-white/20">
                         <h4 className="text-[18px] font-bold text-[#c9c9c9] mb-2">Emotional Connection:</h4>
                         <p className="text-[18px] font-light text-[#c9c9c9]">Full-width imagery creates an immediate emotional impact and builds trust with the target audience.</p>
                     </div>
                 </div>
             </div>
        </div>

        {/* Comparison Old vs New */}
        <div className="mt-32">
             <motion.h2 {...fadeInUp} className="text-[40px] font-extralight text-center mb-16">Comparison Old vs. New</motion.h2>

             <div className="space-y-16">
                 {/* Image Comparison */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <img src={img2341XShotsSo1} className="w-full rounded-lg opacity-70" alt="Old" />
                      <img src={img3941XShotsSo1} className="w-full rounded-lg shadow-xl" alt="New" />
                 </div>

                 {/* Row 1 */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                     <motion.div {...fadeInUp} className="bg-[#222] p-6 rounded-lg border border-[#BAA176]/30">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-6 h-6 flex-shrink-0">
                                <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                                    <path d={svgPaths.p426380} fill="#DE2424" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-[16px] font-medium text-[#f5f5f5]">Text-heavy & Cognitive load</h4>
                                <p className="text-[16px] font-extralight text-[#f5f5f5] mt-2">The original interface relied on dense paragraphs describing the doctor's history. This created a high cognitive load.</p>
                            </div>
                        </div>
                     </motion.div>
                     <motion.div {...fadeInUp} className="bg-[#222] p-6 rounded-lg border border-[#BAA176]/30">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-6 h-6 flex-shrink-0 bg-[#19c11f] rounded-full flex items-center justify-center">
                                <svg viewBox="0 0 12 9" fill="none" className="w-3 h-3">
                                    <path d={svgPaths.p35d39780} fill="white" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-[16px] font-medium text-[#f5f5f5]">Visual storytelling</h4>
                                <p className="text-[16px] font-extralight text-[#f5f5f5] mt-2">The redesign shifts from 'telling' to 'showing'. By replacing text blocks with editorial photography and concise copy.</p>
                            </div>
                        </div>
                     </motion.div>
                 </div>
                 
                 {/* Row 2 */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                     <motion.div {...fadeInUp} className="bg-[#222] p-6 rounded-lg border border-[#BAA176]/30">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-6 h-6 flex-shrink-0">
                                <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                                    <path d={svgPaths.p426380} fill="#DE2424" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-[16px] font-medium text-[#f5f5f5]">Passive Navigation (Dead-ends)</h4>
                                <p className="text-[16px] font-extralight text-[#f5f5f5] mt-2">The user journey was static. With no clear Call-to-Action (CTA) buttons in the viewport, visitors were left to wander.</p>
                            </div>
                        </div>
                     </motion.div>
                     <motion.div {...fadeInUp} className="bg-[#222] p-6 rounded-lg border border-[#BAA176]/30">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-6 h-6 flex-shrink-0 bg-[#19c11f] rounded-full flex items-center justify-center">
                                <svg viewBox="0 0 12 9" fill="none" className="w-3 h-3">
                                    <path d={svgPaths.p35d39780} fill="white" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-[16px] font-medium text-[#f5f5f5]">Conversion-Led Architecture</h4>
                                <p className="text-[16px] font-extralight text-[#f5f5f5] mt-2">Active guidance. Strategic placement of primary buttons ('Rezervovať') and sticky navigation ensures the booking flow is always just one tap away.</p>
                            </div>
                        </div>
                     </motion.div>
                 </div>

                 {/* Row 3 - New */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                     <motion.div {...fadeInUp} className="bg-[#222] p-6 rounded-lg border border-[#BAA176]/30">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-6 h-6 flex-shrink-0">
                                <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                                    <path d={svgPaths.p426380} fill="#DE2424" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-[16px] font-medium text-[#f5f5f5]">Sterile "Clinical" Atmosphere</h4>
                                <p className="text-[16px] font-extralight text-[#f5f5f5] mt-2">The generic white background and standard typography felt indistinguishable from a public hospital or a dental practice, failing to justify premium pricing.</p>
                            </div>
                        </div>
                     </motion.div>
                     <motion.div {...fadeInUp} className="bg-[#222] p-6 rounded-lg border border-[#BAA176]/30">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-6 h-6 flex-shrink-0 bg-[#19c11f] rounded-full flex items-center justify-center">
                                <svg viewBox="0 0 12 9" fill="none" className="w-3 h-3">
                                    <path d={svgPaths.p35d39780} fill="white" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-[16px] font-medium text-[#f5f5f5]">Aspirational Lifestyle Branding</h4>
                                <p className="text-[16px] font-extralight text-[#f5f5f5] mt-2">The 'Dark Mode' aesthetic with gold accents reframes the service from a 'medical procedure' to a 'lifestyle upgrade', aligning with the expectations of the Instagram clientele.</p>
                            </div>
                        </div>
                     </motion.div>
                 </div>
             </div>
        </div>

        {/* Project Impact */}
        <div className="mt-32 pb-20">
             <motion.h2 {...fadeInUp} className="text-[40px] font-extralight text-center mb-16">Project Impact</motion.h2>
             
             <div className="max-w-4xl mx-auto text-center mb-16">
                 <p className="text-[16px] font-extralight text-[#c9c9c9] leading-relaxed">
                    The redesign transformed Prime Clinic’s digital presence from a static informational page into a conversion-focused mobile experience. By implementing a scalable Design System with Figma Variables, the new interface is not only visually consistent with the premium brand but also engineered for rapid future iterations and developer handoff.
                 </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {[
                     {
                         title: "System architecture",
                         desc: "Using Figma Variables reduced the iteration time by roughly 30%. It proved that investing time in a solid setup early on pays off.",
                         paths: [svgPaths.pee9ac80, svgPaths.p3023d180, svgPaths.p2b7e5f00, svgPaths.p2e907800],
                         color: "#3ADAC7"
                     },
                     {
                         title: "UX Insight",
                         desc: "I learned that for luxury segments, 'Less is More'. Removing dense text in favour of high-fidelity imagery and negative space actually increased the perceived value.",
                         paths: [svgPaths.pbfe8900, svgPaths.p1ec883c0, svgPaths.p1c936100, svgPaths.p1389c180, svgPaths.p2eb2ac00, svgPaths.p3d5d4300],
                         color: "#3ADAC7"
                     },
                     {
                         title: "Future steps",
                         desc: "The next step would be A/B testing the floating 'Book Now' button placement on mobile to strictly measure conversion rate improvements with real traffic.",
                         paths: [svgPaths.p258a0100],
                         color: "#3ADAC7"
                     }
                 ].map((item, idx) => (
                    <motion.div 
                        key={idx}
                        {...fadeInUp}
                        className="bg-[#222]/50 p-8 rounded-2xl border border-[#353535] flex flex-col gap-6"
                    >
                        <div className="w-10 h-10">
                            <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                                {item.paths.map((p, i) => (
                                    <path key={i} d={p} fill={item.color} />
                                ))}
                            </svg>
                        </div>
                        <h4 className="text-[24px] font-semibold text-[#f5f5f5]">{item.title}</h4>
                        <p className="text-[16px] font-extralight text-[#9f9f9f]">{item.desc}</p>
                    </motion.div>
                 ))}
             </div>
        </div>

      </div>
    </div>
  );
}
