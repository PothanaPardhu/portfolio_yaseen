import { motion } from 'framer-motion';

const TextContent = () => {
  const lineReveal = {
    initial: { y: "110%" },
    animate: { y: 0 },
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <div className="flex flex-col justify-between h-full p-12 no-select">
      {/* Header Row */}
      <div className="flex justify-between items-start">
        <motion.div initial="initial" animate="animate" transition={{ staggerChildren: 0.1, delayChildren: 1.4 }}>
          <div className="overflow-hidden">
            <motion.h2 variants={lineReveal} className="text-white font-bold text-2xl tracking-tighter">Glass</motion.h2>
          </div>
          <div className="overflow-hidden mt-[-4px]">
            <motion.p variants={lineReveal} className="text-white/40 text-[9px] uppercase tracking-[0.2em] font-medium">morphic effect</motion.p>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 0.6 }} 
          transition={{ delay: 1.6 }}
          className="text-white text-[9px] uppercase tracking-[0.3em] font-bold"
        >
          Let's create
        </motion.p>
      </div>

      {/* Main Center Reveal - 3 distinct lines as per video */}
      <div className="text-center space-y-0 translate-y-[-20px]">
        {["Hello", "I'm a", "Video Editor"].map((text, i) => (
          <div key={text} className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 1.8 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`text-5xl font-black tracking-tighter ${text === "Video Editor" ? "text-[#FF0000]" : "text-white"}`}
            >
              {text}
            </motion.h1>
          </div>
        ))}
      </div>

      {/* Social Handle */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 0.3 }} 
        transition={{ delay: 2.3 }}
        className="text-center"
      >
        <p className="text-white text-[11px] font-medium tracking-tight">@Shubrao8</p>
      </motion.div>
    </div>
  );
};

export default TextContent;