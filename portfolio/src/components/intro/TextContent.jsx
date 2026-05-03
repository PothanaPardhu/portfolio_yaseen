import { motion } from 'framer-motion';

const TextContent = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 1.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col justify-between h-full p-10 no-select"
    >
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <motion.div variants={itemVariants}>
          <h2 className="text-white font-bold text-xl leading-none">Glass</h2>
          <p className="text-white/60 text-[10px] font-light tracking-wide uppercase mt-1">
            morphic effect
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="text-white text-[10px] font-medium uppercase tracking-[0.2em] opacity-80">
            Let's create
          </p>
        </motion.div>
      </div>

      {/* Center Section (Hero Title) */}
      <motion.div variants={itemVariants} className="text-center mb-10">
        <h1 className="text-white text-4xl md:text-5xl font-black leading-[1.1] tracking-tight">
          Hello<br />
          <span className="font-medium text-white/90">I'm a</span><br />
          <span className="text-brand-red">Video Editor</span>
        </h1>
      </motion.div>

      {/* Bottom Section (Social/Handle) */}
      <motion.div variants={itemVariants} className="text-center">
        <p className="text-white/40 text-xs font-mono tracking-widest">
          @Shubrao8
        </p>
      </motion.div>
    </motion.div>
  );
};

export default TextContent;