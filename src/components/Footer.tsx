import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="flex min-h-[50px] flex-col items-center justify-between border-t border-zinc-800 px-6 py-4 text-[11px] text-zinc-400 sm:flex-row sm:px-10 sm:py-0">
      <div className="mb-4 sm:mb-0">&copy; 2026 Victor Eyoma — Data-Driven Full-Stack Engineer</div>
      <div className="flex flex-wrap justify-center gap-5 font-bold uppercase tracking-widest text-zinc-100">
        <a href="https://github.com/victoreyoma" target="_blank" className="opacity-60 hover:opacity-100 transition-opacity">GITHUB</a>
        <a href="#" className="opacity-60 hover:opacity-100 transition-opacity">LINKEDIN</a>
        <a href="#" className="opacity-60 hover:opacity-100 transition-opacity italic">FYP / ZKP_LOGIC</a>
      </div>
    </footer>
  );
}
