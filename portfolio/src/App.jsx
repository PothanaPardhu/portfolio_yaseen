import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HeroIntro from './components/intro/HeroIntro';
import Navbar from './components/layout/Navbar';

function App() {
  const [isIntroActive, setIsIntroActive] = useState(true);

  // The timer is currently inactive (commented out) so you can 
  // manually test the transition using the "Skip Intro" button.
  useEffect(() => {
    const timer = setTimeout(() => {
      // setIsIntroActive(false); 
    }, 5000); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black min-h-screen w-full selection:bg-brand-red/30">
      <AnimatePresence mode="wait">
        {isIntroActive ? (
          <motion.div
            key="hero-intro"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0, 
              scale: 1.1, 
              filter: "blur(20px)",
              transition: { duration: 0.8, ease: "circIn" } 
            }}
          >
            <HeroIntro />
            
            {/* The Skip button allows manual entry to the portfolio content */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
              onClick={() => setIsIntroActive(false)}
              className="absolute bottom-10 right-10 z-50 text-white/40 text-[10px] uppercase tracking-widest hover:text-brand-red transition-colors cursor-pointer"
            >
              Skip Intro —&gt;
            </motion.button>
          </motion.div>
        ) : (
          /* Step 8 Implementation: The Main Portfolio Interface */
          <motion.div
            key="portfolio-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative min-h-screen w-full"
          >
            {/* Navbar appears only after the intro exits */}
            <Navbar />
            
            <section className="pt-32 px-10">
              <motion.h2 
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-white text-8xl font-black tracking-tighter"
              >
                SELECTED <br />
                <span className="text-white/20">WORKS</span>
              </motion.h2>
              
              {/* Project Grid logic will be implemented here next */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-20 border-t border-white/10 pt-10"
              >
                <p className="text-white/40 uppercase tracking-[0.3em] text-[10px]">
                  Scroll to explore
                </p>
              </motion.div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;