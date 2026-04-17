/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Internship from './components/Internship';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="mx-auto flex h-[768px] w-[1024px] flex-col overflow-hidden bg-zinc-950 text-zinc-100 antialiased shadow-2xl ring-1 ring-zinc-800">
      <Navbar />
      <main className="grid flex-1 grid-cols-[360px_1fr] gap-6 overflow-hidden p-[30px_40px]">
        <section className="flex flex-col gap-6 overflow-y-auto pr-2 scrollbar-hide">
          <Hero />
          <Internship />
          <Skills />
        </section>
        <section className="flex flex-col gap-5 overflow-y-auto pr-2 scrollbar-hide">
          <Projects />
        </section>
      </main>
      <Footer />
    </div>
  );
}
