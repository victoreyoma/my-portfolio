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
    <div className="mx-auto flex min-h-screen w-full flex-col bg-zinc-950 text-zinc-100 antialiased lg:h-screen lg:max-w-[1280px] lg:overflow-hidden lg:shadow-2xl lg:ring-1 lg:ring-zinc-800">
      <Navbar />
      <main className="grid flex-1 grid-cols-1 gap-6 p-6 lg:grid-cols-[360px_1fr] lg:overflow-hidden lg:p-[30px_40px]">
        <section className="flex flex-col gap-6 lg:overflow-y-auto lg:pr-2 lg:scrollbar-hide">
          <Hero />
          <Internship />
          <Skills />
        </section>
        <section className="flex flex-col gap-5 lg:overflow-y-auto lg:pr-2 lg:scrollbar-hide">
          <Projects />
        </section>
      </main>
      <Footer />
    </div>
  );
}
