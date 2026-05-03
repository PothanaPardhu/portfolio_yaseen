import { motion } from 'framer-motion';

const GlassCard = ({ children }) => {
  // Snappy timing from WhatsApp Video 2026-05-03 at 11.39.48_2.mp4
  const snapEase = [0.23, 1, 0.32, 1];

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        delay: 0.3, 
        type: "spring", 
        stiffness: 220, 
        damping: 18 
      }}
      className="relative w-[280px] h-[360px] rounded-[32px] border border-white/20 bg-white/10 backdrop-blur-3xl overflow-hidden z-20"
    >
      {/* 1. Top Static Mask */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[160%] h-[100px] bg-black z-10"
        style={{ clipPath: 'ellipse(50% 100% at 50% 0%)' }}
      />

      {/* 2. Bottom Container with Liquid Fill */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[160%] h-[140px] bg-black overflow-hidden z-10"
        style={{ clipPath: 'ellipse(50% 100% at 50% 100%)' }}
      >
        {/* The Liquid Fill - Rising within the mask */}
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ 
            delay: 0.8, 
            duration: 0.7, 
            ease: snapEase 
          }}
          className="w-full h-full bg-brand-red shadow-[0_-15px_30px_rgba(255,0,0,0.6)]"
        />
      </div>

      {/* 3. Text Content Layer */}
      <div className="relative z-30 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;