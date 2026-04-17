import { motion } from 'motion/react';
import { Github, ExternalLink, FlaskConical, Atom, Binary } from 'lucide-react';
import { PROJECTS } from '../constants';

export default function Projects() {
  return (
    <div className="flex flex-col gap-5">
      {/* Lab 01: The Flagship */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-all hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]">
        <div className="mb-3 flex justify-between items-start">
          <div>
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-[1px] text-indigo-400">
              Lab 01 // The Flagship
            </span>
            <div className="text-[18px] font-bold text-zinc-100">{PROJECTS.flagship.title}</div>
          </div>
          <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-[9px] font-extrabold uppercase text-white">
            Active Deploy
          </span>
        </div>
        <p className="mb-3 text-[13px] leading-relaxed text-zinc-400">
          {PROJECTS.flagship.description}
        </p>
        <div className="flex gap-4">
          <a href={PROJECTS.flagship.link} className="text-[10px] font-bold uppercase text-indigo-400 hover:underline">[ View Code ]</a>
          <a href={PROJECTS.flagship.demo} className="text-[10px] font-bold uppercase text-indigo-400 hover:underline">[ Live Demo ]</a>
        </div>
      </div>

      {/* Lab 02: AI Research Grid */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-all hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]">
        <span className="mb-3 block text-[10px] font-bold uppercase tracking-[1px] text-indigo-400">
          Lab 02 // AI Research Grid
        </span>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {PROJECTS.ai.map((project) => (
            <MiniProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>

      {/* Lab 03: Engineering Lab */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-all hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]">
        <span className="mb-3 block text-[10px] font-bold uppercase tracking-[1px] text-indigo-400">
          Lab 03 // Engineering Lab
        </span>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {PROJECTS.engineering.map((project, idx) => (
            <div key={project.id} className={`${idx === 0 ? 'sm:col-span-2' : ''}`}>
              <MiniProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniProjectCard({ title, description, link }: any) {
  return (
    <div className="h-full rounded-md border border-zinc-800 bg-zinc-950 p-3">
      <h5 className="mb-1 text-[12px] font-bold text-zinc-100">{title}</h5>
      <p className="mb-2 text-[10px] leading-tight text-zinc-400">{description}</p>
      <div className="flex gap-2">
        <a href={link} target="_blank" className="text-[10px] font-semibold text-indigo-400 hover:underline">Code</a>
      </div>
    </div>
  );
}
