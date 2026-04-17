import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { Layers, Database, Zap } from 'lucide-react';

const icons = {
  'Full-Stack': <Layers size={20} />,
  'Data Science': <Database size={20} />,
  'Blockchain/Logic': <Zap size={20} />,
};

export default function Skills() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
      {SKILLS.slice(0, 2).map((skillGroup) => (
        <div key={skillGroup.category} className="skill-group">
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-[1px] text-indigo-400">
            {skillGroup.category}
          </span>
          <div className="flex flex-wrap gap-1">
            {skillGroup.items.map((item) => (
              <span
                key={item}
                className="rounded-[3px] bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
