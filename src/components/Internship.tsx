import { motion } from 'motion/react';
import { Network, Blocks, Code2, LineChart } from 'lucide-react';

export default function Internship() {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-5">
      <span className="mb-3 block text-[10px] font-bold uppercase tracking-[1px] text-indigo-400">
        SkillAhead Internship Spotlight
      </span>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="evolution-col">
          <h4 className="mb-1.5 text-[12px] font-bold text-zinc-100">Data Analysis</h4>
          <p className="text-[11px] leading-[1.4] text-zinc-400">
            Leveraged ML to extract predictive insights from complex datasets (Wine/Cancer Research).
          </p>
        </div>
        <div className="evolution-col">
          <h4 className="mb-1.5 text-[12px] font-bold text-zinc-100">Full-Stack Dev</h4>
          <p className="text-[11px] leading-[1.4] text-zinc-400">
            Transitioned into building high-scale React applications with Firebase integration.
          </p>
        </div>
      </div>
    </div>
  );
}
