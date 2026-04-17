import { motion } from 'motion/react';
import { Menu, FileText, Github, Linkedin } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex h-[60px] items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-4 sm:px-10 sticky top-0 z-[100]">
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-bold tracking-[2px] uppercase text-zinc-100 sm:text-sm">
          Victor Eyoma <span className="text-indigo-500">_</span>
        </span>
      </div>
      
      <div className="flex items-center gap-[30px]">
        <div className="hidden items-center gap-2 text-[12px] text-zinc-400 md:flex">
          <span className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" />
          System Status: Operational
        </div>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:victoreyoma@gmail.com"
          className="rounded-[4px] bg-indigo-500 px-[18px] py-2 text-[12px] font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.15)] transition-all hover:bg-indigo-400 uppercase tracking-wider"
        >
          Let's work
        </motion.a>
      </div>
    </nav>
  );
}
