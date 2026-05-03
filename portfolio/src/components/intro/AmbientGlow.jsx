import { motion } from 'framer-motion';
const AmbientGlow = () => {
  return (
    <div className="absolute inset-0 bg-black overflow-hidden pointer-events-none">
      {/* 1. Subtle Radial Background Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#450000_0%,transparent_50%)] opacity-40" />

      {/* 2. The Primary Rising Bloom */}
      <motion.div
        initial={{ y: "100%", opacity: 0, scale: 0.8 }}
        animate={{ y: "30%", opacity: 0.7, scale: 1.1 }}
        transition={{ 
          duration: 2.2, 
          ease: [0.22, 1, 0.36, 1] 
        }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150vw] h-[80vh] rounded-[100%] blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #FF0000 0%, #8B0000 50%, transparent 100%)'
        }}
      />
    </div>
  );
};

export default AmbientGlow;