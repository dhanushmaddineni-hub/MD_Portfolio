import { NavLink } from 'react-router-dom';
import { User, Briefcase, Mail, Phone, MapPin, Github, Linkedin, Award, Code, BookOpen, UserCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const links = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Works" },
  ];

  return (
    <nav id="navbar" className="relative z-50 w-full px-8 md:px-12 py-10 flex justify-between items-baseline border-b border-editorial-border bg-editorial-bg">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xl font-bold tracking-tighter uppercase"
      >
        M. Dhanush
      </motion.div>
      <div className="flex gap-8 md:gap-12">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 
              `text-[10px] uppercase tracking-[0.3em] font-semibold transition-all duration-300 ${
                isActive ? 'opacity-100 border-b border-editorial-text' : 'opacity-40 hover:opacity-100'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
