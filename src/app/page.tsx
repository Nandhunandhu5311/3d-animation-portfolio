import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="bg-transparent min-h-screen text-white selection:bg-teal-500/30 selection:text-teal-200">
      
      <div className="relative w-full z-0">
        <ScrollyCanvas />
      </div>

      <About />
      <Projects />
      
      {/* Call to Action & Footer */}
      <footer className="bg-black/60 backdrop-blur-3xl border-t border-white/5 pt-24 pb-8 px-6 relative z-10 w-full overflow-hidden">
        {/* Glow effect at top of footer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-full max-w-lg h-[200px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 mb-4">
              Let&apos;s build <br className="hidden md:block" /> something great.
            </h2>
            <p className="text-neutral-400 font-light max-w-md text-lg">
              Always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-6 md:gap-8 items-center flex-wrap justify-center">
            <a href="mailto:nandhunandhu1912@gmail.com" className="group relative px-8 py-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center gap-3 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <svg className="w-5 h-5 text-white/50 group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-medium text-sm md:text-base tracking-wide text-white/80 group-hover:text-white transition-colors">nandhunandhu1912@gmail.com</span>
            </a>
            <a href="tel:+919344485311" className="group relative px-8 py-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center gap-3 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <svg className="w-5 h-5 text-white/50 group-hover:text-emerald-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-medium text-sm md:text-base tracking-wide text-white/80 group-hover:text-white transition-colors">+91 9344485311</span>
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-20 pt-8 border-t border-white/10 gap-6">
          <div className="flex gap-8">
            <a href="https://linkedin.com/in/nandhakumar-s" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest">
              LinkedIn
            </a>
            <a href="https://github.com/Nandhunandhu5311" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest">
              GitHub
            </a>
          </div>
          <p className="text-xs font-mono text-neutral-600 uppercase tracking-widest">
            © {new Date().getFullYear()} Nandhakumar S. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
