import { motion } from 'framer-motion';

const GlassCard = ({ children }) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 120, 
        damping: 20, 
        delay: 0.5 
      }}
      className="relative w-[320px] h-[520px] md:w-[420px] md:h-[580px] rounded-[48px] glass-card overflow-hidden z-10"
    >
      {/* Top Moon Mask (Static Black) */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[160%] h-[140px] bg-black"
        style={{ clipPath: 'ellipse(50% 100% at 50% 0%)' }}
      />

      {/* Bottom Moon Container */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[160%] h-[200px] bg-black"
        style={{ clipPath: 'ellipse(50% 100% at 50% 100%)' }}
      >
        {/* The Liquid Fill Animation */}
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ 
            delay: 1.2, 
            duration: 1.2, 
            ease: [0.16, 1, 0.3, 1] 
          }}
          className="w-full h-full bg-brand-red"
          style={{ clipPath: 'ellipse(50% 100% at 50% 100%)' }}
        />
      </div>

      {/* Content Slot */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;