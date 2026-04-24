import { motion } from 'motion/react';

export default function Projects() {
  const projects = [
    {
      id: "01",
      title: "OPSD PowerDesk",
      period: "Aug 2025 – Dec 2025",
      description: "A real-time dashboard to monitor power system data such as generation, load demand, and system performance.",
      highlights: [
        "Data visualization features (charts, graphs, and alerts).",
        "Trend, fault, and efficiency identification.",
      ],
    },
    {
      id: "02",
      title: "RESTful Blog API",
      period: "Aug 2025 – Dec 2025",
      description: "A complete RESTful API for a blog platform using the Node.js HTTP module.",
      highlights: [
        "Full CRUD operations for posts, comments, and users.",
        "Postman for testing and documentation.",
      ],
    },
    {
      id: "03",
      title: "3D Game Prototype",
      period: "Aug 2025 – Dec 2025",
      description: "Functional 3D game prototype using Unity3D and C#.",
      highlights: [
        "Core C# OOP concepts for mechanics.",
        "Unity3D physics and graphics systems.",
      ],
    }
  ];

  return (
    <div className="space-y-20 py-8">
      <div className="max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8 flex items-center space-x-4"
        >
          <span className="h-[1px] w-12 bg-editorial-text opacity-30"></span>
          <span className="text-[11px] uppercase tracking-[0.3em] font-bold">Selected Works</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[48px] md:text-[72px] leading-[1] font-serif font-light tracking-[-0.04em] mb-8"
        >
          Featured <br/>
          <span className="italic">Case Studies.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 mb-4 flex items-center justify-between">
              <span>Project / {project.id}</span>
              <span>{project.period}</span>
            </div>
            
            <h3 className="text-3xl font-serif leading-tight mb-4 group-hover:italic transition-all">
              {project.title}
            </h3>
            
            <p className="text-sm text-gray-500 leading-relaxed max-w-sm mb-6 font-medium">
              {project.description}
            </p>

            <ul className="space-y-2 mb-8 font-sans">
              {project.highlights.map((highlight, i) => (
                <li key={i} className="text-[11px] uppercase tracking-widest text-gray-400 font-bold flex items-center gap-3">
                  <span className="h-px w-3 bg-editorial-border"></span>
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-center pt-6 border-t border-editorial-border">
              <div className="text-[10px] font-bold opacity-30 uppercase tracking-widest">
                PROJECT STATUS: ARCHIVED
              </div>
              <div className="text-[10px] font-bold opacity-30 uppercase tracking-widest">
                EST. 2026
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
