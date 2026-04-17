import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="flex h-[50px] items-center justify-between border-t border-zinc-800 px-10 text-[11px] text-zinc-400">
      <div>&copy; 2026 Victor Eyoma — Data-Driven Full-Stack Engineer</div>
      <div className="flex gap-5 font-bold uppercase tracking-widest text-zinc-100">
        <a href="https://github.com/victoreyoma" target="_blank" className="opacity-60 hover:opacity-100 transition-opacity">GITHUB</a>
        <a href="#" className="opacity-60 hover:opacity-100 transition-opacity">LINKEDIN</a>
        <a href="#" className="opacity-60 hover:opacity-100 transition-opacity italic">FYP / ZKP_LOGIC</a>
      </div>
    </footer>
  );
}
