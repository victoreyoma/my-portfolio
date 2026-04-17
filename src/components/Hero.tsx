import { motion } from 'motion/react';
import { Terminal, Database, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section">
      <span className="mb-3 block text-[10px] font-bold uppercase tracking-[1px] text-indigo-400">
        Professional Profile
      </span>
      <h1 className="mb-3 text-[32px] font-bold leading-[1.1] tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400">
        Engineering the Intersection of Data & Dev.
      </h1>
      <p className="text-[14px] leading-[1.5] text-zinc-400">
        From predictive modeling to full-stack ecosystems. I build software that thinks.
      </p>
    </section>
  );
}
