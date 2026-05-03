import { motion } from 'framer-motion';

const HeroIntro = () => {
  const snapEase = [0.23, 1, 0.32, 1];

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-black overflow-hidden no-select">
      
      {/* 1. THE REAR BACKGROUND LAYER (Z-0) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 left-10 italic text-white/90 font-black text-2xl">
          shubrao
        </div>
        <div className="absolute top-[12%] left-1/2 -translate-x-1/2 text-white/5 font-black text-9xl tracking-widest">
          PRO
        </div>

        {/* This is the ONLY red element: A soft ambient glow BEHIND the card */}
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "40%", opacity: 0.4 }}
          transition={{ duration: 1.5, ease: snapEase }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[130vw] h-[70vh] bg-brand-red blur-[180px] rounded-full"
        />
      </div>

      {/* 2. THE MASTER RECTANGULAR FRAME (Z-10) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-[88vw] h-[62vh] max-w-[850px] max-h-[480px] rounded-[44px] border border-white/10 bg-white/[0.01] overflow-hidden flex items-center justify-center"
      >
        {/* Master Frame Masks (Top & Bottom curves) */}
        <div className="absolute top-0 w-full h-1/2 bg-black mask-top opacity-95" />
        <div className="absolute bottom-0 w-full h-1/2 bg-black mask-bottom opacity-95" />

        {/* 3. THE CENTRAL VERTICAL GLASS CARD (Z-20) */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 180, damping: 20 }}
          className="relative z-20 w-[310px] h-[400px] rounded-[36px] border border-white/20 bg-white/[0.03] backdrop-blur-[50px] shadow-2xl overflow-hidden"
        >
          {/* Internal Card Masks - Keeping the 'Moon' aesthetic but removing red */}
          <div className="absolute top-0 w-full h-[90px] bg-black mask-top opacity-90" />
          <div className="absolute bottom-0 w-full h-[120px] bg-black mask-bottom opacity-90" />

          {/* 4. TYPOGRAPHY LAYER (Z-30) - High Visibility */}
          <div className="relative z-30 p-10 h-full flex flex-col justify-between text-white">
            <div className="flex justify-between items-start">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
                <h3 className="font-bold text-2xl leading-none">Glass</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mt-1">morphic effect</p>
              </motion.div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 1.4 }} className="text-[9px] font-bold uppercase tracking-widest">
                Let's create
              </motion.p>
            </div>

            <div className="flex flex-col">
              {["Hello", "I'm a", "Video Editor"].map((text, i) => (
                <div key={i} className="overflow-hidden h-[50px]">
                  <motion.h1
                    initial={{ y: 60 }}
                    animate={{ y: 0 }}
                    transition={{ delay: 1.6 + (i * 0.1), duration: 0.6, ease: snapEase }}
                    className={`text-[44px] font-black leading-none tracking-tighter ${text === "Video Editor" ? "text-brand-red" : ""}`}
                  >
                    {text}
                  </motion.h1>
                </div>
              ))}
            </div>

            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 2.2 }}
              className="text-center text-[10px] font-mono tracking-widest opacity-40"
            >
              @Shubrao8
            </motion.p>
          </div>
        </motion.div>
      </motion.div>

    </div>
  );
};

export default HeroIntro;