"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Edit3,
  Globe,
  Layout,
  Library,
  Lightbulb,
  GraduationCap,
  Users,
  Star,
  ShieldCheck,
  Menu
} from "lucide-react";
import {
  ScrapbookCard,
  Sticker,
  StickerButton,
  HandwrittenText,
  Tape,
} from "@/components/ui/scrapbook-ui";
import { cn } from "@/lib/utils";

// --- Components ---

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background/80 backdrop-blur-md border-b-2 border-dashed border-gray-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary w-8 h-8 rounded-full flex items-center justify-center border-2 border-foreground shadow-sm">
            <span className="font-bold text-foreground font-hand text-xl mt-1">T</span>
          </div>
          <span className="font-bold text-xl tracking-tight">Teachify</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-hand text-lg text-gray-700">
          <a href="#features" className="hover:text-primary transition-colors hover:rotate-2 transform inline-block">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors hover:-rotate-2 transform inline-block">How it Works</a>
          <a href="#testimonials" className="hover:text-primary transition-colors hover:rotate-1 transform inline-block">Stories</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden md:block font-bold hover:underline decoration-wavy decoration-secondary decoration-2 text-sm">Log in</button>
          <StickerButton className="px-5 py-2 text-sm" variant="primary">
            Get Started
          </StickerButton>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Notebook margin line */}
      <div className="absolute left-8 md:left-24 top-0 bottom-0 w-px bg-red-300/40 opacity-70 hidden md:block" />
      <div className="absolute left-10 md:left-26 top-0 bottom-0 w-px bg-red-300/40 opacity-70 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full pl-0 md:pl-32">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
          >
            <Sticker className="bg-secondary/30 text-secondary-foreground text-sm uppercase tracking-wider border-secondary rotate-[-2deg]">
              AI-Powered Learning Assistant
            </Sticker>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-foreground"
          >
            Smarter Teaching. <br />
            <span className="relative inline-block mt-2">
              <span className="relative z-10">Better Learning.</span>
              <span className="absolute bottom-3 left-0 right-0 h-4 bg-primary/40 -z-10 -rotate-1 rounded-sm" />
            </span>
          </motion.h1>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
          >
            <HandwrittenText className="text-2xl md:text-3xl max-w-lg leading-relaxed text-gray-600 rotate-1">
              Your new favorite teaching assistant that helps you design lessons, grade adaptively, and guide every student.
            </HandwrittenText>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-4 items-center"
          >
            <StickerButton className="text-xl px-8 py-4 bg-primary text-foreground hover:bg-primary/90">
              Start Free Trial
            </StickerButton>
            <button className="px-8 py-4 rounded-full border-2 border-foreground font-bold hover:bg-muted transition-colors flex items-center gap-2 group bg-white">
              <span className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">▶</span>
              View Demo
            </button>
          </motion.div>
        </div>

        <div className="relative mt-8 lg:mt-0">
           {/* Decorative elements */}
           <div className="absolute -top-12 -right-8 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
           <div className="absolute top-1/2 -left-12 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />

          <ScrapbookCard rotate={3} className="relative bg-white z-10 w-full max-w-md mx-auto lg:mx-0 p-2 pb-8">
             <Tape className="-top-4 left-1/2 -translate-x-1/2 rotate-2" />
             <div className="bg-gray-100 rounded-md overflow-hidden aspect-[4/3] relative group border border-gray-200">
                {/* Abstract UI Mockup */}
                <div className="absolute inset-0 bg-slate-50 p-4 flex flex-col gap-3">
                   <div className="h-4 bg-gray-200 w-1/3 rounded-sm" />
                   <div className="flex gap-2 h-full">
                      <div className="w-1/4 h-full bg-blue-50 rounded-sm border border-blue-100 p-2 space-y-2">
                        <div className="w-full h-2 bg-blue-200/50 rounded-full"/>
                        <div className="w-2/3 h-2 bg-blue-200/50 rounded-full"/>
                      </div>
                      <div className="flex-1 space-y-2 relative">
                         <div className="h-20 bg-white border border-gray-200 rounded-lg p-2 shadow-sm flex gap-2">
                             <div className="w-12 h-12 bg-gray-100 rounded-md shrink-0" />
                             <div className="space-y-1 flex-1">
                                <div className="h-2 bg-gray-200 w-3/4 rounded-full" />
                                <div className="h-2 bg-gray-200 w-1/2 rounded-full" />
                             </div>
                         </div>
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-12 bg-yellow-100 border border-yellow-300 text-yellow-800 text-[10px] px-2 py-1 shadow-sm font-hand">
                            Drag & Drop!
                         </div>
                         <div className="h-20 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                            <span className="text-gray-400 font-hand text-sm">Next Block</span>
                         </div>
                      </div>
                   </div>
                </div>
                
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  className="absolute bottom-4 right-4 bg-white p-2 shadow-lg rounded-lg border border-gray-100 flex items-center gap-2 z-20"
                >
                   <div className="bg-green-100 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-600" /></div>
                   <span className="text-xs font-bold text-green-800">Ready to Assign</span>
                </motion.div>
             </div>
             <div className="mt-4 flex justify-between items-center px-2">
                <HandwrittenText className="text-xl text-foreground rotate-[-1deg]">Classroom 4B - Science</HandwrittenText>
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center shadow-sm text-xs font-bold text-gray-400">
                        U{i}
                     </div>
                   ))}
                </div>
             </div>
          </ScrapbookCard>
          
          <Sticker rotate={-6} color="bg-accent" className="absolute -bottom-6 -left-6 z-20 shadow-xl border-4 text-lg p-4">
             Teacher Approved!
          </Sticker>
        </div>
      </div>
    </section>
  );
}

function RoleTab({ active, onClick, icon: Icon, label, color }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 p-6 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-3 relative overflow-hidden group min-w-[120px]",
        active ? "bg-white border-foreground shadow-[4px_4px_0px_0px_rgba(51,51,51,1)] -translate-y-1" : "bg-transparent border-transparent hover:bg-white/50 hover:scale-105"
      )}
    >
      <div className={cn("w-12 h-12 rounded-full flex items-center justify-center border-2 border-foreground transition-transform group-hover:scale-110 shadow-sm", color)}>
        <Icon className="w-6 h-6 text-foreground" />
      </div>
      <span className={cn("font-bold text-lg", active ? "text-foreground" : "text-gray-500")}>{label}</span>
    </button>
  );
}

function Features() {
  const [activeTab, setActiveTab] = React.useState("teacher");

  return (
    <section id="features" className="py-20 relative">
       <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
             <div className="inline-block transform -rotate-1">
                <span className="bg-secondary/40 px-4 py-1 font-bold rounded-full border-2 border-foreground/10 text-sm tracking-wide uppercase">Everything you need</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-extrabold text-foreground">A Companion for Everyone</h2>
             <HandwrittenText className="text-2xl text-gray-500">Because learning is a team sport.</HandwrittenText>
          </div>

          <div className="flex flex-wrap justify-center gap-4 bg-muted/40 p-2 rounded-3xl mb-12 border-2 border-dashed border-gray-300 max-w-2xl mx-auto">
             <RoleTab 
               active={activeTab === "teacher"} 
               onClick={() => setActiveTab("teacher")}
               icon={GraduationCap}
               label="Teachers"
               color="bg-primary"
             />
             <RoleTab 
               active={activeTab === "student"} 
               onClick={() => setActiveTab("student")}
               icon={BookOpen}
               label="Students"
               color="bg-secondary"
             />
             <RoleTab 
               active={activeTab === "parent"} 
               onClick={() => setActiveTab("parent")}
               icon={Users}
               label="Parents"
               color="bg-accent"
             />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {activeTab === "teacher" && (
                <>
                  <FeatureCard 
                     icon={Layout} 
                     title="Visual Canvas" 
                     desc="Drag & drop lesson planner. Create weeks of content in minutes, not hours."
                     color="bg-orange-100"
                     rotate={-1}
                  />
                  <FeatureCard 
                     icon={Library} 
                     title="Content Bank" 
                     desc="Access thousands of shared blocks from other certified teachers."
                     color="bg-blue-100"
                     rotate={1}
                  />
                  <FeatureCard 
                     icon={CheckCircle2} 
                     title="Auto-Grading" 
                     desc="AI handles the quizzes so you can focus on the mentoring."
                     color="bg-green-100"
                     rotate={-1}
                  />
                </>
             )}
             {activeTab === "student" && (
                <>
                  <FeatureCard 
                     icon={Lightbulb} 
                     title="AI Hints" 
                     desc="Stuck on a problem? Get gentle nudges, not just answers."
                     color="bg-yellow-100"
                     rotate={1}
                  />
                   <FeatureCard 
                     icon={Globe} 
                     title="Anywhere Access" 
                     desc="Join classes and complete homework from any device."
                     color="bg-purple-100"
                     rotate={-1}
                  />
                   <FeatureCard 
                     icon={Star} 
                     title="Fun Progress" 
                     desc="Earn badges and stickers as you master new topics."
                     color="bg-pink-100"
                     rotate={1}
                  />
                </>
             )}
             {activeTab === "parent" && (
                <>
                  <FeatureCard 
                     icon={ShieldCheck} 
                     title="Total Clarity" 
                     desc="See exactly what your child is learning this week."
                     color="bg-emerald-100"
                     rotate={-1}
                  />
                   <FeatureCard 
                     icon={Users} 
                     title="Teacher Connect" 
                     desc="Direct line to teachers without the email clutter."
                     color="bg-cyan-100"
                     rotate={1}
                  />
                   <FeatureCard 
                     icon={CheckCircle2} 
                     title="Homework Tracker" 
                     desc="Know when assignments are due and completed."
                     color="bg-teal-100"
                     rotate={-1}
                  />
                </>
             )}

          </div>
       </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, desc, color, rotate = 0 }: any) {
   return (
      <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         whileHover={{ y: -5, rotate: rotate * 2 }}
         className={cn("bg-white p-8 rounded-2xl border-4 border-white shadow-xl hover:shadow-2xl transition-all h-full")}
         style={{ transform: `rotate(${rotate}deg)` }}
      >
         <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border-2 border-black/5 shadow-sm", color)}>
            <Icon className="w-7 h-7 text-foreground" />
         </div>
         <h3 className="text-xl font-bold mb-3">{title}</h3>
         <p className="text-gray-500 leading-relaxed font-medium">{desc}</p>
      </motion.div>
   )
}

function CanvasShowcase() {
   return (
      <section className="py-24 px-6 overflow-hidden">
         <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div className="order-2 lg:order-1 relative px-8 py-4">
                  <div className="absolute inset-0 bg-primary/20 transform rotate-3 rounded-[3rem] -z-10 blur-xl scale-95" />
                  
                  <div className="relative bg-white rounded-xl border-8 border-white shadow-2xl overflow-hidden transform -rotate-1">
                     <div className="h-8 bg-gray-100 border-b flex items-center px-4 gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                     </div>
                     <div className="p-8 aspect-video bg-slate-50 relative flex items-center justify-center">
                        <div className="absolute top-4 left-4 w-32 h-20 bg-white border border-dashed border-gray-300 rounded-lg" />
                        <div className="absolute bottom-12 right-12 w-40 h-24 bg-blue-50 border border-blue-200 rounded-lg shadow-sm transform rotate-2 p-2">
                            <div className="w-full h-2 bg-blue-200 rounded-full mb-2" />
                            <div className="w-2/3 h-2 bg-blue-200 rounded-full" />
                        </div>
                        
                        <div className="bg-white p-4 rounded-xl shadow-lg border-2 border-primary flex flex-col items-center gap-2 z-10 w-48">
                            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                                <span className="text-xl">🎥</span>
                            </div>
                            <span className="font-bold text-sm">Video Lesson</span>
                        </div>
                        
                        {/* Cursor */}
                        <div className="absolute top-1/2 left-1/2 translate-x-12 translate-y-8 z-20">
                            <div className="w-4 h-4 bg-black rotate-12 transform origin-top-left" style={{ clipPath: "polygon(0 0, 0% 100%, 100% 50%)" }} />
                        </div>
                     </div>
                  </div>

                  {/* Floating stickers */}
                  <div className="absolute -top-4 -right-2 bg-white p-3 rounded-lg shadow-lg rotate-6 border-b-4 border-gray-200">
                     <Edit3 className="w-6 h-6 text-primary" />
                  </div>
                  <div className="absolute -bottom-6 left-10 bg-secondary px-4 py-2 rounded-lg shadow-lg -rotate-3 border-2 border-white">
                     <span className="font-bold text-sm text-foreground">Drag & Drop Logic</span>
                  </div>
               </div>
               
               <div className="order-1 lg:order-2 space-y-8">
                  <div className="inline-block bg-white px-4 py-1 rounded-full border-2 border-foreground text-sm font-bold tracking-wider uppercase text-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                     For Teachers
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-foreground">
                     The <span className="text-secondary decoration-wavy underline decoration-4 underline-offset-4">Canvas Creator</span>
                  </h2>
                  <p className="text-xl text-gray-600 leading-relaxed font-medium">
                     Forget rigid forms. Design lessons like you're arranging a desk. 
                     Drag text, video, quizzes, and AI tutors onto an infinite canvas.
                  </p>
                  
                  <ul className="space-y-4 pt-4">
                     {[
                        "Pre-built lesson templates",
                        "Smart Content Bank access",
                        "One-click distribution to classes"
                     ].map((item, i) => (
                        <li key={i} className="flex items-center gap-4 text-lg font-hand text-gray-700">
                           <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold border-2 border-primary text-primary-foreground stroke-current">
                              <CheckCircle2 className="w-5 h-5 text-yellow-600" />
                           </div>
                           <span className="text-xl">{item}</span>
                        </li>
                     ))}
                  </ul>

                  <div className="pt-4">
                    <StickerButton variant="primary" className="bg-foreground text-white border-primary">
                        Try the Canvas Demo
                    </StickerButton>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}

function TrustSection() {
   return (
      <section className="py-24 bg-primary/5 border-y-2 border-dashed border-gray-300 relative overflow-hidden">
         <div className="absolute -left-10 top-10 w-24 h-24 bg-yellow-400 rounded-full opacity-20 blur-xl" />
         <div className="absolute right-10 bottom-10 w-32 h-32 bg-purple-400 rounded-full opacity-20 blur-xl" />
         
         <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
            <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center shadow-md mb-6 border-4 border-primary">
               <ShieldCheck className="w-10 h-10 text-primary" />
            </div>
            <blockquote className="text-3xl md:text-5xl font-bold leading-tight relative font-hand text-gray-800">
               "AI is the co-pilot. <br/>
               <span className="text-foreground bg-primary px-4 py-1 transform -rotate-2 inline-block mt-3 shadow-sm">You are the Captain.</span>"
            </blockquote>
            <HandwrittenText className="text-2xl mt-4 max-w-2xl mx-auto text-gray-500">
               Every assignment, grade, and lesson block is reviewed and approved by you. 
               We just do the heavy lifting.
            </HandwrittenText>
         </div>
      </section>
   )
}

function Footer() {
   return (
      <footer className="bg-white pt-24 pb-12 border-t-8 border-primary relative">
         <Tape className="top-[-26px] left-1/2 -translate-x-1/2 rotate-0 w-48" />
         
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-4 col-span-1 md:col-span-2 pr-8">
               <div className="flex items-center gap-2">
                  <div className="bg-primary w-8 h-8 rounded-full flex items-center justify-center border-2 border-foreground">
                     <span className="font-bold text-foreground font-hand">T</span>
                  </div>
                  <span className="font-bold text-xl">Teachify</span>
               </div>
               <p className="text-gray-500 font-medium leading-relaxed">
                  The whimsical LMS that brings the joy back to teaching and learning.
                  Built with ❤️ for classrooms everywhere.
               </p>
            </div>
            <div>
               <h4 className="font-bold mb-6 text-lg">Product</h4>
               <ul className="space-y-3 text-gray-500 font-medium">
                  <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Canvas Demo</a></li>
               </ul>
            </div>
            <div>
                <h4 className="font-bold mb-6 text-lg">Company</h4>
               <ul className="space-y-3 text-gray-500 font-medium">
                  <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
               </ul>
            </div>
         </div>
         <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-dashed border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 font-medium">
            <p>© 2026 Teachify Education Inc.</p>
            <div className="flex gap-4">
               <span>Made with Next.js & Tailwind</span>
            </div>
         </div>
      </footer>
   )
}

// --- Main Page ---

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 overflow-x-hidden">
       <style jsx global>{`
         .bg-grid-pattern {
            background-image: 
               linear-gradient(#E5E5E5 1px, transparent 1px), 
               linear-gradient(90deg, #E5E5E5 1px, transparent 1px);
            background-size: 40px 40px;
            opacity: 0.6;
         }
       `}</style>
       
       <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0" />
       
       <div className="relative z-10">
         <Navbar />
         <Hero />
         <Features />
         
         {/* How It Works Divider - SVG Scribble */}
         <div className="py-8 w-full overflow-hidden opacity-30 text-primary">
            <svg viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
                <path d="M0,30 Q150,5 300,30 T600,30 T900,30 T1200,30" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="10 5" />
            </svg>
         </div>
         
         <CanvasShowcase />
         
         <TrustSection />
         
         <section className="py-32 px-6 text-center bg-white relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
            <div className="max-w-3xl mx-auto space-y-10 relative z-10">
               <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight">Ready to turn the page?</h2>
               <p className="text-xl md:text-2xl text-gray-600 font-hand">Join 10,000+ teachers creating the future of learning.</p>
               <motion.div 
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
               >
                   <StickerButton className="text-2xl px-12 py-6 shadow-2xl bg-primary hover:bg-yellow-400 text-foreground border-4 border-white ring-4 ring-primary/20">
                      Start Your Free Trial
                   </StickerButton>
               </motion.div>
               <p className="text-sm text-gray-400 font-medium">No credit card requiredH • Cancel anytime</p>
            </div>
         </section>
         
         <Footer />
       </div>
    </main>
  );
}
