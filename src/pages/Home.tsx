import { Mail, Phone, MapPin, Github, Linkedin, Award, Code, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const personalDetails = {
    name: "Maddineni Dhanush",
    phone: "(91) 7386302958",
    emailCollege: "se23ucse217@mahindrauniversity.edu.in",
    emailPersonal: "danushmaddineni@gmail.com",
    address: "Mahindra University, Hyderabad, India - 500043",
    linkedin: "https://www.linkedin.com/in/dhanush-maddineni-568925333",
  };

  const skills = [
    "C", "C#", "Python", "Matlab", "Javascript", "HTML", "CSS", "Mysql", "Git"
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    viewport: { once: true }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
      {/* Hero Left branding */}
      <div className="md:col-span-7 flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8 flex items-center space-x-4"
        >
          <span className="h-[1px] w-12 bg-editorial-text opacity-30"></span>
          <span className="text-[11px] uppercase tracking-[0.3em] font-bold">B.Tech Computer Science student</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[60px] md:text-[80px] lg:text-[100px] leading-[0.9] font-serif font-light tracking-[-0.04em] mb-12"
        >
          Designing <br/>
          <span className="italic">Seamless</span> <br/>
          Systems.
        </motion.h1>

        <motion.div 
          {...fadeUp}
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl"
        >
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 mb-4 items-center flex gap-4">
              <span className="h-[2px] w-4 bg-editorial-text"></span>
              About Me
            </h3>
            <p className="text-sm leading-relaxed text-gray-500 font-medium">
              Specializing in high-performance computational systems and user interfaces. Currently pursuing Bachelor of Technology in CS Engineering.
            </p>
          </div>
          <div className="flex items-end">
             <p className="text-sm leading-relaxed text-gray-500 italic pb-1">
              "Developing visual ways to handle complex data operations."
             </p>
          </div>
        </motion.div>
      </div>

      {/* Hero Right Detail panel */}
      <div className="md:col-span-5 space-y-12 bg-editorial-accent/50 md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none">
        <motion.div 
          {...fadeUp}
          className="w-full aspect-[4/5] bg-white border border-editorial-border p-2 shadow-2xl relative group overflow-hidden"
        >
           <img 
              src="https://img.sanishtech.com/u/8cbd4329082bc87df80fa5b033af7b7d.jpeg" 
              alt="Maddineni Dhanush" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 select-none"
              referrerPolicy="no-referrer"
           />
           <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
              <div className="h-[2px] w-8 bg-white mb-3"></div>
              <div className="text-lg font-serif italic leading-tight drop-shadow-md">Professional Profile</div>
           </div>
        </motion.div>

        <motion.div 
          {...fadeUp}
          className="space-y-6"
        >
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 mb-4 flex items-center gap-4">
            <span className="h-[2px] w-4 bg-editorial-text"></span>
            Contact Details
          </h2>
          <div className="space-y-4 font-serif text-xl tracking-tight">
             <div className="group">
               <span className="block text-[10px] uppercase tracking-widest opacity-30 mb-1 font-sans">Mobile</span>
               <a href={`tel:${personalDetails.phone}`} className="hover:italic transition-all">{personalDetails.phone}</a>
             </div>
             <div className="group">
               <span className="block text-[10px] uppercase tracking-widest opacity-30 mb-1 font-sans">University</span>
               <a href={`mailto:${personalDetails.emailCollege}`} className="hover:italic transition-all break-all">{personalDetails.emailCollege}</a>
             </div>
             <div className="group">
               <span className="block text-[10px] uppercase tracking-widest opacity-30 mb-1 font-sans">Personal</span>
               <a href={`mailto:${personalDetails.emailPersonal}`} className="hover:italic transition-all break-all">{personalDetails.emailPersonal}</a>
             </div>
          </div>
        </motion.div>

        <motion.div 
          {...fadeUp}
          className="space-y-6"
        >
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 mb-4 flex items-center gap-4">
            <span className="h-[2px] w-4 bg-editorial-text"></span>
            Technical Stack
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
             {skills.map((skill) => (
               <span key={skill} className="text-lg font-serif italic tracking-tight hover:text-gray-400 cursor-default transition-colors">
                 {skill}
               </span>
             ))}
          </div>
        </motion.div>

        <motion.div 
          {...fadeUp}
          className="pt-8 border-t border-editorial-border"
        >
           <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 mb-4 flex items-center gap-4">
            <span className="h-[2px] w-4 bg-editorial-text"></span>
            Achievements
          </h3>
          <p className="text-xl font-serif leading-snug italic text-gray-700">
            "Won the Mahindra University Inter-College Kabaddi Tournament (2025–2026) as a captain of the college team."
          </p>
        </motion.div>
      </div>
    </div>
  );
}
