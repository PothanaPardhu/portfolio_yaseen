import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-6"
    >
      <div className="text-white font-black text-xl tracking-tighter">
        PP<span className="text-brand-red">.</span>
      </div>
      
      <div className="flex gap-8">
        {['Work', 'About', 'Contact'].map((item) => (
          <button 
            key={item}
            className="text-white/50 text-xs uppercase tracking-widest hover:text-white transition-colors"
          >
            {item}
          </button>
        ))}
      </div>
    </motion.nav>
  );
};

export default Navbar;