"use client";

import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "O-RAN Based Secure Digital Health IoT System",
    category: "IoT / Cybersecurity",
    description: "Developed a secure IoT-based healthcare solution using Open RAN in private networks. Integrated Twofish encryption to ensure safe and reliable patient data communication.",
    link: "#",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "Quick Hire – Doorstep Services Platform",
    category: "Full-Stack Web App",
    description: "Built a web application that connects users with local service providers. Enables quick booking of services yielding improved accessibility and efficiency for users.",
    link: "#",
    color: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "LifeLink – Emergency Assistance Platform",
    category: "Real-time Application",
    description: "Designed a real-time application that connects individuals during emergencies, helping coordinate essential services and improving response time in critical situations.",
    link: "#",
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    title: "AI-Powered Internship & Project Recommender",
    category: "Machine Learning",
    description: "Developed an intelligent system that suggests internships and projects based on user skills and interests, helping students make better career decisions.",
    link: "#",
    color: "from-indigo-500/20 to-blue-500/20"
  },
  {
    title: "AI-Driven Traffic Management System",
    category: "AI / Smart Cities",
    description: "Implemented a machine learning model to predict traffic congestion, optimize signal timings, and enhance urban traffic flow in smart cities.",
    link: "#",
    color: "from-pink-500/20 to-rose-500/20"
  }
];

export default function Projects() {
  return (
    <section className="relative w-full bg-transparent py-40 px-6 md:px-12 lg:px-24">
      {/* Decorative gradient orb for the section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-6">
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Works</span>.
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Card Container */ }
              <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-3xl rounded-3xl border border-white/10 transition-colors duration-500 group-hover:bg-white/[0.04]" />
              
              {/* Subtle hover glow */ }
              <div className={`absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${project.color} blur-xl z-0 rounded-3xl`} />
              
              {/* Inner highlight */ }
              <div className="absolute inset-0 rounded-3xl border border-white/10 opacity-0 group-hover:opacity-100 mix-blend-overlay pointer-events-none transition-opacity duration-500" />

              <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-between min-h-[380px]">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                  <p className="inline-block px-3 py-1 mb-6 text-xs font-mono tracking-widest text-white/70 bg-white/5 rounded-full border border-white/10">
                    {project.category}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight drop-shadow-sm">
                    {project.title}
                  </h3>
                  <p className="text-neutral-400 leading-relaxed font-light mb-8 max-w-sm text-lg">
                    {project.description}
                  </p>
                </div>

                <div className="mt-auto overflow-hidden">
                  <span className="inline-flex items-center text-sm font-semibold tracking-wider uppercase text-white/60 group-hover:text-white transition-colors duration-300 transform group-hover:translate-x-2">
                    View Project
                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
