"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative w-full bg-transparent py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: About & Career Objective */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="relative p-10 md:p-14 bg-white/[0.02] border border-white/10 rounded-[2.5rem] backdrop-blur-2xl overflow-hidden group"
          >
            {/* Subtle glow on hover */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full group-hover:bg-emerald-500/20 transition-colors duration-700 pointer-events-none" />

            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white mb-8">About Me.</h2>
            <p className="text-neutral-400 font-light leading-loose text-lg mb-6">
              I&apos;m a passionate and growth-driven technologist focused on building impactful digital solutions. 
              With a strong foundation in <span className="text-white font-medium">Python</span> and modern web technologies, 
              I enjoy transforming innovative ideas into real-world applications.
            </p>
            <p className="text-neutral-400 font-light leading-loose text-lg">
              I&apos;m particularly interested in AI, IoT, and full-stack development, and I continuously explore new technologies 
              to stay ahead in a fast-evolving tech landscape.
            </p>
            
            <div className="mt-12 bg-black/20 p-8 rounded-[2rem] border border-white/5 shadow-inner">
              <h3 className="text-xl font-bold tracking-tight text-white mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Career Objective
              </h3>
              <p className="text-neutral-400 font-light leading-relaxed">
                To work in a dynamic and innovation-driven organization where I can apply my technical skills, 
                contribute to meaningful projects, and continuously grow as a software professional.
              </p>
            </div>
          </motion.div>

          {/* Education & Experience in one row for desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative p-10 bg-white/[0.02] border border-white/10 rounded-[2.5rem] backdrop-blur-2xl overflow-hidden group"
            >
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-500/10 blur-[60px] rounded-full group-hover:bg-blue-500/20 transition-colors duration-700 pointer-events-none" />
              <h3 className="text-2xl font-bold tracking-tight text-white mb-8">Education</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-medium">Master of Computer Applications (MCA)</h4>
                  <p className="text-neutral-500 text-sm">M. Kumarasamy College of Engineering | 2024 – 2026</p>
                </div>
                <div>
                  <h4 className="text-white font-medium">Bachelor of Computer Applications (BCA)</h4>
                  <p className="text-neutral-500 text-sm">Karpagam Academy of Higher Education | 2021 – 2024</p>
                </div>
                <div>
                  <h4 className="text-white font-medium">Higher Secondary Certificate</h4>
                  <p className="text-neutral-500 text-sm">Thamarai Matric Higher Secondary School | 2020 – 2021</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative p-10 bg-white/[0.02] border border-white/10 rounded-[2.5rem] backdrop-blur-2xl overflow-hidden group"
            >
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/10 blur-[60px] rounded-full group-hover:bg-purple-500/20 transition-colors duration-700 pointer-events-none" />
              <h3 className="text-2xl font-bold tracking-tight text-white mb-8">Experience</h3>
              <div className="mb-6">
                <h4 className="text-white font-medium">App Development Intern</h4>
                <p className="text-neutral-500 text-sm mb-2">Let&apos;s Game Tech</p>
                <ul className="list-disc list-outside ml-4 text-sm text-neutral-400 space-y-1 font-light marker:text-neutral-600">
                  <li>Gained hands-on experience in mobile app development</li>
                  <li>Worked on real-time application features and UI implementation</li>
                </ul>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white mb-6 mt-8">Certifications</h3>
              <ul className="space-y-3">
                <li className="text-neutral-400 text-sm font-light">
                  <strong className="text-white font-medium">NoviTech:</strong> AI, Data Analytics, UI/UX
                </li>
                <li className="text-neutral-400 text-sm font-light">
                  <strong className="text-white font-medium">FreeCodeCamp:</strong> Data Analysis & ML with Python
                </li>
                <li className="text-neutral-400 text-sm font-light">
                  <strong className="text-white font-medium">NPTEL:</strong> Foundation of Cloud, IoT & Edge ML
                </li>
                <li className="text-neutral-400 text-sm font-light">
                  <strong className="text-white font-medium">Infosys:</strong> Ethical Hacking & Cloud Computing
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative p-10 md:p-14 bg-white/[0.02] border border-white/10 rounded-[2.5rem] backdrop-blur-2xl flex flex-col h-full overflow-hidden group"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full group-hover:bg-indigo-500/20 transition-colors duration-700 pointer-events-none" />
          <h3 className="text-3xl font-bold tracking-tight text-white mb-10">Skillset</h3>
          
          <div className="space-y-8 flex-1">
            <div>
              <h4 className="text-neutral-500 font-mono text-xs tracking-widest uppercase mb-4">Programming</h4>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Java', 'XML'].map((skill) => (
                  <span key={skill} className="px-5 py-2.5 bg-black/40 border border-white/10 rounded-full text-sm text-neutral-300 font-medium tracking-wide shadow-sm hover:border-white/30 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-neutral-500 font-mono text-xs tracking-widest uppercase mb-4">Web Development</h4>
              <div className="flex flex-wrap gap-2">
                {['HTML', 'React.js', 'Tailwind CSS', 'PostgreSQL'].map((skill) => (
                  <span key={skill} className="px-5 py-2.5 bg-black/40 border border-white/10 rounded-full text-sm text-neutral-300 font-medium tracking-wide shadow-sm hover:border-white/30 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-neutral-500 font-mono text-xs tracking-widest uppercase mb-4">Interpersonal Skills</h4>
              <div className="flex flex-col gap-3">
                {['Team Collaboration', 'Effective Communication', 'Problem-Solving Mindset', 'Adaptability'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                    <span className="text-neutral-400 font-light">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
