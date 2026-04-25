"use client";

import { Inter, JetBrains_Mono } from "next/font/google";
import { Bot, Code2, Rocket, ShieldAlert, Timer, Trophy, CheckCircle2, ChevronRight, Play } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Switched to TypeScript for a modern SaaS vibe
const codeToType = `function longestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0, best = 0;
  
  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    if (lastSeen.has(char) && lastSeen.get(char)! >= left) {
      left = lastSeen.get(char)! + 1;
    }
    lastSeen.set(char, right);
    best = Math.max(best, right - left + 1);
  }
  
  return best;
}`;

type HeroPhase = "typing" | "cursorMove" | "click" | "processing" | "success";

const roadmap = [
  { title: "Core Data Structures", desc: "Arrays, Strings, Hash Maps, Linked Lists." },
  { title: "Pattern Recognition", desc: "Sliding Window, Two Pointers, Graph Traversal." },
  { title: "Advanced Execution", desc: "Dynamic Programming, Tries, System Design." },
];

export default function Page() {
  const [phase, setPhase] = useState<HeroPhase>("typing");
  const [typedIndex, setTypedIndex] = useState(0);
  const [countdown, setCountdown] = useState(14 * 60 + 59);
  
  // Dynamic Cursor Coordinates
  const editorRef = useRef<HTMLDivElement | null>(null);
  const runButtonRef = useRef<HTMLButtonElement | null>(null);
  const [cursorStart, setCursorStart] = useState({ x: 0, y: 0 });
  const [cursorTarget, setCursorTarget] = useState({ x: 0, y: 0 });

  // Scroll Animations for Roadmap
  const pathRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: pathRef,
    offset: ["start center", "end center"],
  });
  const pathHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const typedText = useMemo(() => codeToType.slice(0, typedIndex), [typedIndex]);

  // Perfect Cursor Targeting Logic
  useEffect(() => {
    const calculatePositions = () => {
      if (!editorRef.current || !runButtonRef.current) return;
      const editorRect = editorRef.current.getBoundingClientRect();
      const btnRect = runButtonRef.current.getBoundingClientRect();

      // Start somewhere near the bottom middle of the editor
      setCursorStart({
        x: editorRect.width * 0.3,
        y: editorRect.height * 0.8,
      });

      // Target exactly the center of the Run button relative to the editor container
      setCursorTarget({
        x: btnRect.left - editorRect.left + btnRect.width / 2,
        y: btnRect.top - editorRect.top + btnRect.height / 2,
      });
    };

    calculatePositions();
    window.addEventListener("resize", calculatePositions);
    // Recalculate slightly after mount to ensure layout is stable
    setTimeout(calculatePositions, 100); 
    return () => window.removeEventListener("resize", calculatePositions);
  }, []);

  // Master Animation Sequence
  useEffect(() => {
    if (phase === "typing") {
      setTypedIndex(0);
      let i = 0;
      const id = setInterval(() => {
        i += 1;
        setTypedIndex(i);
        if (i >= codeToType.length) {
          clearInterval(id);
          setTimeout(() => setPhase("cursorMove"), 500);
        }
      }, 20); // Typing speed
      return () => clearInterval(id);
    }
    if (phase === "cursorMove") {
      const id = setTimeout(() => setPhase("click"), 1200);
      return () => clearTimeout(id);
    }
    if (phase === "click") {
      const id = setTimeout(() => setPhase("processing"), 300);
      return () => clearTimeout(id);
    }
    if (phase === "processing") {
      const id = setTimeout(() => setPhase("success"), 1500);
      return () => clearTimeout(id);
    }
    if (phase === "success") {
      const id = setTimeout(() => setPhase("typing"), 4000); // Wait before looping
      return () => clearTimeout(id);
    }
  }, [phase]);

  // Fake Contest Timer
  useEffect(() => {
    const id = setInterval(() => {
      setCountdown((prev) => (prev <= 0 ? 14 * 60 + 59 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className={`${inter.variable} ${mono.variable} relative min-h-screen overflow-x-hidden bg-[#050505] text-white font-sans selection:bg-[#ffa116]/30`}>
      
      {/* Immersive Background Elements */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-[-20%] left-1/2 h-[800px] w-[1000px] -translate-x-1/2 rounded-full bg-[#ffa116]/[0.07] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-[#ff5500]/[0.05] blur-[150px]" />
        {/* Modern Dot Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Glass Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#050505]/70 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#ffa116] to-[#ff6a00] shadow-[0_0_20px_rgba(255,161,22,0.3)]">
              <Code2 className="h-5 w-5 text-black" />
            </div>
            <span className="text-lg font-bold tracking-tight">CodePulse</span>
          </div>
          <nav className="hidden gap-8 text-sm font-medium text-gray-400 md:flex">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#path" className="hover:text-white transition-colors">Roadmap</a>
            <a href="#pro" className="hover:text-white transition-colors">Pro</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-gray-300 hover:text-white">Sign In</button>
            <button className="rounded-full bg-white px-5 py-2 text-sm font-bold text-black transition-transform hover:scale-105">Get Started</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid w-full max-w-7xl gap-16 px-6 pt-24 pb-32 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pt-32">
        
        {/* Hero Copy */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col justify-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffa116]/30 bg-[#ffa116]/10 px-4 py-1.5 text-xs font-semibold text-[#ffa116]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffa116] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffa116]"></span>
            </span>
            Next-Gen Execution Engine
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight leading-[1.1] md:text-6xl xl:text-7xl">
            Stop guessing.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffa116] to-[#ff5500]">Start cracking.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-gray-400 leading-relaxed">
            The only technical interview platform with real-time AI code reviews, pressure-tested execution, and a path engineered to get you hired.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="group relative rounded-xl bg-[#ffa116] px-8 py-4 font-bold text-black transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,161,22,0.4)] overflow-hidden">
              <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative flex items-center gap-2">Start Coding Now <ChevronRight className="w-4 h-4"/></span>
            </button>
            <button className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-bold text-white backdrop-blur-md transition-colors hover:bg-white/10">
              Explore Problems
            </button>
          </div>
        </motion.div>

        {/* Animated Editor Widget */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="relative">
          <div ref={editorRef} className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
            
            {/* Editor Header */}
            <div className="flex items-center justify-between border-b border-white/5 bg-[#111] px-4 py-3">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                <div className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                <div className="h-3 w-3 rounded-full bg-[#27C93F]" />
              </div>
              <div className="text-xs font-mono text-gray-500">longestSubstring.ts</div>
              
              {/* Dynamic Run Button */}
              <motion.button
                ref={runButtonRef}
                animate={
                  phase === "click" ? { scale: 0.9, backgroundColor: "rgba(255,161,22,0.4)" } :
                  phase === "processing" ? { scale: 1, backgroundColor: "rgba(255,161,22,0.15)" } :
                  { scale: 1, backgroundColor: "rgba(255,255,255,0.05)" }
                }
                className="relative z-10 flex items-center gap-1.5 rounded-md border border-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors"
              >
                {phase === "processing" ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="h-3 w-3 rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <Play className="w-3 h-3 text-green-400 fill-current" />
                )}
                Run Code
              </motion.button>
            </div>

            {/* Code Body */}
            <div className="relative p-6 font-mono text-[13px] leading-relaxed text-gray-300 min-h-[320px]">
              <pre><code>{typedText}</code>
                {phase === "typing" && <span className="animate-pulse text-[#ffa116] ml-0.5">|</span>}
              </pre>

              {/* Fake Mouse Cursor */}
              {(phase === "cursorMove" || phase === "click") && (
                <motion.div
                  className="pointer-events-none absolute z-50 hidden md:block"
                  initial={{ x: cursorStart.x, y: cursorStart.y, opacity: 0 }}
                  animate={{ 
                    x: cursorTarget.x, 
                    y: cursorTarget.y, 
                    opacity: 1,
                    scale: phase === "click" ? 0.9 : 1 
                  }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} // Smooth bezier curve
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                    <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 01.35-.15h6.42c.45 0 .67-.54.35-.85L6.35 3.35a.5.5 0 00-.85.35z" fill="white" stroke="black" strokeWidth="1.5" />
                  </svg>
                </motion.div>
              )}
            </div>

            {/* Success Terminal Slide-up */}
            <AnimatePresence>
              {phase === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[#0A0A0A]/95 p-5 backdrop-blur-md"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span className="font-bold text-green-400">Accepted</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="rounded-lg bg-white/5 p-3 border border-white/5">
                      <p className="text-gray-500 mb-1">Runtime</p>
                      <p className="text-white text-sm font-semibold">12 ms <span className="text-[#ffa116] ml-1">(Beats 99.4%)</span></p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-3 border border-white/5">
                      <p className="text-gray-500 mb-1">Memory</p>
                      <p className="text-white text-sm font-semibold">42.1 MB</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      </section>

      {/* Feature Showcase Grid */}
      <section id="features" className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
        <div className="mb-16">
          <h2 className="text-3xl font-bold md:text-5xl">Engineered for dominance.</h2>
          <p className="mt-4 text-gray-400">Stop practicing blind. Get visual, actionable feedback instantly.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          
          {/* Feature 1: AI Coach Box */}
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-8 transition-colors hover:border-[#ffa116]/30">
            <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-red-500/10 blur-[80px] transition-opacity group-hover:bg-[#ffa116]/10" />
            <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffa116]/10 text-[#ffa116]">
              <Bot className="h-5 w-5" />
            </div>
            <h3 className="mb-2 text-2xl font-bold">Real-Time AI Coaching</h3>
            <p className="mb-8 text-sm text-gray-400">We analyze your time complexity instantly and suggest production-grade optimizations.</p>
            
            {/* Code Highlight Mockup */}
            <div className="relative rounded-xl border border-red-500/20 bg-[#050505] p-5 font-mono text-xs text-gray-300 shadow-xl">
              <p>for (let i = 0; i &lt; n; i++) {'{'}</p>
              <p className="relative inline-block border-b-2 border-dashed border-red-500 bg-red-500/10 px-1 py-0.5 mt-1">
                &nbsp;&nbsp;for (let j = 0; j &lt; n; j++) {'{'}
              </p>
              <p className="mt-1">&nbsp;&nbsp;&nbsp;&nbsp;/* operations */</p>
              <p>{'}'}</p>
              
              {/* Floating Tooltip */}
              <div className="absolute right-4 top-[50%] w-48 rounded-lg border border-[#ffa116]/40 bg-[#1a1a1a] p-3 shadow-2xl font-sans">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#ffa116]">
                  <ShieldAlert className="h-3.5 w-3.5" /> O(n²) Detected
                </div>
                <p className="text-[11px] text-gray-400">Nested loops found. Consider using a HashMap to optimize to O(n).</p>
              </div>
            </div>
          </div>

          {/* Feature 2: Contest Mode */}
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-8 transition-colors hover:border-[#ffa116]/30">
            <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <Trophy className="h-5 w-5" />
            </div>
            <h3 className="mb-2 text-2xl font-bold">Pressure-Tested Contests</h3>
            <p className="mb-8 text-sm text-gray-400">Simulate real interview environments with weekly timed battles and live leaderboards.</p>
            
            <div className="rounded-xl border border-white/5 bg-[#050505] p-5 shadow-xl">
              <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                  <span className="text-xs font-bold uppercase tracking-widest text-red-500">Live Global</span>
                </div>
                <span className="font-mono text-lg font-bold">
                  {String(Math.floor(countdown / 60)).padStart(2, "0")}:{String(countdown % 60).padStart(2, "0")}
                </span>
              </div>
              <div className="space-y-2">
                {["A. Chen", "S. Malik", "You (Solving)"].map((name, i) => (
                  <div key={name} className={`flex justify-between rounded-lg px-3 py-2 text-sm ${i === 2 ? "border border-[#ffa116]/30 bg-[#ffa116]/10" : "bg-white/5"}`}>
                    <span className={i === 2 ? "font-bold text-[#ffa116]" : "text-gray-300"}>{i + 1}. {name}</span>
                    <span className="font-mono text-gray-500">{1980 - i * 12}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Roadmap Section */}
      <section id="path" className="mx-auto w-full max-w-5xl px-6 py-24 lg:px-10">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold md:text-5xl">The optimal path to hired.</h2>
          <p className="mt-4 text-gray-400">Don't grind blindly. Follow a curriculum designed by FAANG engineers.</p>
        </div>

        <div className="relative" ref={pathRef}>
          {/* Animated Track Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div 
            style={{ height: pathHeight }} 
            className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-[#ffa116] to-[#ff5500] md:left-1/2 md:-translate-x-1/2" 
          />

          <div className="space-y-16">
            {roadmap.map((step, i) => (
              <motion.div 
                key={step.title} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col gap-6 md:flex-row md:items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Center Node */}
                <div className="absolute left-6 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#050505] bg-[#ffa116] shadow-[0_0_15px_#ffa116] md:left-1/2" />
                
                <div className="ml-16 flex-1 md:ml-0 md:px-12">
                  <div className={`rounded-2xl border border-white/10 bg-[#111] p-8 transition-colors hover:border-[#ffa116]/30 ${i % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                    <span className="text-xs font-bold text-[#ffa116] uppercase tracking-wider">Phase 0{i + 1}</span>
                    <h3 className="mt-2 text-2xl font-bold">{step.title}</h3>
                    <p className="mt-3 text-sm text-gray-400">{step.desc}</p>
                  </div>
                </div>
                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto w-full max-w-5xl px-6 pb-24 lg:px-10">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-[#ffa116]/20 bg-[#111] p-12 text-center shadow-[0_0_50px_rgba(255,161,22,0.1)] md:p-20">
          <div className="absolute inset-0 bg-gradient-to-t from-[#ffa116]/10 to-transparent pointer-events-none" />
          <h2 className="relative z-10 text-3xl font-bold md:text-5xl">Ready to pass the screen?</h2>
          <p className="relative z-10 mx-auto mt-4 max-w-lg text-gray-400">Join elite developers building consistency and crushing interviews.</p>
          <button className="relative z-10 mt-8 rounded-xl bg-white px-10 py-4 font-bold text-black transition-transform hover:scale-105">
            Create Free Account
          </button>
        </div>
      </section>

      {/* Ultra Minimal Footer */}
      <footer className="border-t border-white/5 bg-[#050505] py-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-10">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-[#ffa116]" />
            <span className="text-sm font-bold text-white">CodePulse Inc.</span>
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Problems</a>
            <a href="#" className="hover:text-white transition-colors">Leaderboard</a>
            <a href="#" className="hover:text-white transition-colors">Pro Plan</a>
          </div>
        </div>
      </footer>
    </main>
  );
}