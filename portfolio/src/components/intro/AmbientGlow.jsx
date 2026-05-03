import { motion } from 'framer-motion';

const AmbientGlow = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black no-select">
      {/* 1. The 'PRO' Watermark */}
      <div className="absolute top-[12%] w-full flex justify-center">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-white text-[10rem] md:text-[16rem] font-black tracking-[1.5em] ml-[0.75em]"
        >
          PRO
        </motion.span>
      </div>

      {/* 2. The Rising Red Glow Sphere */}
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: "40%", opacity: 0.7 }}
        transition={{ 
          duration: 2, 
          ease: [0.23, 1, 0.32, 1], // Custom cinematic ease
        }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] h-[70vh] bg-brand-red blur-ultra rounded-[100%]"
      />
    </div>
  );
};

export default AmbientGlow;