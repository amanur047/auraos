/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer-section";
import { motion, useScroll, useTransform } from "motion/react";

export default function App() {
  const { scrollY } = useScroll();

  // Background Parallax
  const yBg1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const yBg2 = useTransform(scrollY, [0, 1000], [0, -200]);

  // Hero Parallax
  const yHeroText = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityHeroText = useTransform(scrollY, [0, 300], [1, 0]);
  const yHeroVideo = useTransform(scrollY, [0, 800], [0, 80]);
  const yIndicatorLeft = useTransform(scrollY, [0, 800], [0, -120]);
  const yIndicatorRight = useTransform(scrollY, [0, 800], [0, 120]);

  // Video 2 Parallax
  const yVideo2 = useTransform(scrollY, [500, 1500], [100, -100]);

  // New Sections Parallax
  const yVideo3 = useTransform(scrollY, [1500, 2500], [100, -100]);
  const yExpIndicatorLeft = useTransform(scrollY, [2100, 3100], [50, -120]);
  const yExpIndicatorRight = useTransform(scrollY, [2100, 3100], [50, 120]);

  return (
    <div className="min-h-screen bg-[#020202] text-white flex flex-col items-center relative overflow-x-hidden selection:bg-amber-500/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div style={{ y: yBg1 }} className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-amber-500/5 blur-[120px] rounded-full" />
        <motion.div style={{ y: yBg2 }} className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full opacity-50" />
      </div>

      <div className="z-50 w-full relative">
        <Navbar />
      </div>

      <main className="w-full max-w-7xl px-6 py-24 flex flex-col items-center z-10 relative">
        {/* Hero Text */}
        <motion.div 
          style={{ y: yHeroText, opacity: opacityHeroText }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium uppercase tracking-widest text-amber-500/80 mb-4 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            The Pinnacle of Wearable Tech
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 leading-tight">
            Aura OS
          </h1>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light">
            Meticulously crafted for the next generation of spatial computing. 
            Blurring the boundaries between physical craftsmanship and digital elegance.
          </p>
        </motion.div>

        {/* The Watch Hero */}
        <motion.div
           style={{ y: yHeroVideo }}
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="relative w-full max-w-4xl mx-auto rounded-[3rem] border border-white/10 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)]"
        >
          <video 
            src="/animation.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-auto object-cover rounded-[3rem]"
          />
          
          {/* Floating Indicators around the watch */}
          <motion.div style={{ y: yIndicatorLeft }} className="hidden lg:block absolute -left-32 top-1/4 w-40 z-20">
             <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 transform -rotate-3 shadow-2xl">
                <div className="text-[10px] uppercase text-amber-500 font-bold mb-1 tracking-wider">Spatial Audio</div>
                <div className="text-xs text-white/70 font-light leading-relaxed">Dynamic head tracking for immersive, theater-like soundscapes.</div>
             </div>
          </motion.div>

          <motion.div style={{ y: yIndicatorRight }} className="hidden lg:block absolute -right-32 bottom-1/4 w-44 z-20">
             <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 transform rotate-3 shadow-2xl">
                <div className="text-[10px] uppercase text-emerald-500 font-bold mb-1 tracking-wider">Haptic Engine</div>
                <div className="text-xs text-white/70 font-light leading-relaxed">Micro-vibrations deliver precise, tactile feedback for every interaction.</div>
             </div>
          </motion.div>
        </motion.div>

        {/* Feature Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-32 max-w-5xl z-20">
           {[
            { title: "Fluid Architecture", desc: "Native 120Hz animations ensuring zero latency and profound responsiveness." },
            { title: "Spatial Depth", desc: "Z-axis scaling brings interfaces to life, creating true depth in a 2D plane." },
            { title: "Contextual Intelligence", desc: "Predictive AI adapts your modes seamlessly throughout your daily journey." }
           ].map((feature, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ delay: i * 0.15, duration: 0.8, ease: "easeOut" }}
               className="bg-white/[0.03] hover:bg-white/[0.08] transition-all duration-500 border border-white/10 rounded-3xl p-8 group backdrop-blur-sm"
             >
                <h3 className="text-xl font-semibold mb-3 group-hover:text-amber-500 transition-colors">{feature.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-light">{feature.desc}</p>
             </motion.div>
           ))}
        </div>

        {/* NEW SECOND VIDEO SECTION */}
        <section className="w-full max-w-6xl mt-40 mb-20 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-200px" }}
            transition={{ duration: 1 }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              An Interface that Breathes.
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg md:text-xl font-light">
              Experience the harmony of spatial design and intuitive gestures, engineered to deliver absolute digital luxury.
            </p>
          </motion.div>

          <motion.div 
            style={{ y: yVideo2 }}
            className="relative w-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
            <video 
              src="/video-2.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-[600px] md:h-[800px] object-cover scale-105"
            />
            <div className="absolute bottom-10 left-10 md:bottom-16 md:left-16 z-20">
               <div className="text-white/50 uppercase tracking-[0.3em] text-xs font-bold mb-2">Performance</div>
               <div className="text-3xl md:text-5xl font-semibold text-white">Fluid 120Hz.</div>
            </div>
          </motion.div>
        </section>

        {/* THIRD VIDEO SECTION */}
        <section className="w-full max-w-6xl mt-40 mb-20 relative z-20 flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            style={{ y: yVideo3 }}
            className="relative w-full md:w-1/2 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
            <video 
              src="/3d_rotate_smart_202604262255.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-[400px] md:h-[600px] object-cover scale-105"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-200px" }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Flawless Integration.
            </h2>
            <p className="text-neutral-400 text-lg md:text-xl font-light leading-relaxed">
              Experience unparalleled synergy between hardware and software. The Aura OS intuitively adapts to your lifestyle, turning complexity into pure simplicity. Every interaction feels natural, every transition feels seamless.
            </p>
          </motion.div>
        </section>

        {/* Experience Video Section */}
        <section className="w-full max-w-4xl mt-32 mb-32 relative z-20 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">The Ultimate Experience</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg font-light">Feel the future on your wrist with our revolutionary OS.</p>
          </motion.div>
          
          <div className="relative w-full rounded-[3rem] border border-white/10 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)]">
            <video 
              src="/experinece.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-auto object-cover rounded-[3rem]"
            />
            
            {/* Floating Indicators around the experience video */}
            <motion.div style={{ y: yExpIndicatorLeft }} className="hidden lg:block absolute -left-32 top-1/4 w-48 z-20">
               <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 transform -rotate-3 shadow-2xl backdrop-blur-md">
                  <div className="text-[10px] uppercase text-cyan-500 font-bold mb-1 tracking-wider">Always-On Display</div>
                  <div className="text-xs text-white/70 font-light leading-relaxed">Vibrant OLED tech that never sleeps, keeping you connected instantly.</div>
               </div>
            </motion.div>

            <motion.div style={{ y: yExpIndicatorRight }} className="hidden lg:block absolute -right-32 bottom-1/4 w-48 z-20">
               <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 transform rotate-3 shadow-2xl backdrop-blur-md">
                  <div className="text-[10px] uppercase text-purple-500 font-bold mb-1 tracking-wider">Biometric Sensors</div>
                  <div className="text-xs text-white/70 font-light leading-relaxed">Advanced health tracking with pinpoint accuracy down to the microsecond.</div>
               </div>
            </motion.div>
          </div>
        </section>
      </main>

      <div className="z-50 w-full relative">
        <Footer />
      </div>
    </div>
  );
}
