/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-editorial-bg font-sans text-editorial-text flex flex-col relative overflow-x-hidden">
      {/* Editorial Background Panel */}
      <div className="fixed top-0 right-0 w-1/3 h-full bg-editorial-accent z-0 border-l border-editorial-border hidden lg:block"></div>
      
      <Navbar />
      
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-8 md:px-12 py-16">
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </main>

      {/* Side Decorative Element */}
      <div className="fixed bottom-12 left-12 hidden xl:flex flex-col space-y-6 z-20">
        <div className="w-px h-24 bg-editorial-text opacity-20 mx-auto"></div>
        <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] uppercase tracking-[0.2em] font-bold opacity-30">
          Portfolio Archive 2026
        </div>
      </div>

      <footer className="relative z-10 w-full px-8 md:px-12 py-12 border-t border-editorial-border mt-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-[11px] opacity-40 uppercase tracking-widest leading-loose text-center md:text-left">
          AVAILABLE FOR OPPORTUNITIES • B.TECH CSE @ MAHINDRA UNIVERSITY <br className="hidden md:block" />
          EST. 2024 — PRESENT
        </div>
        <div className="flex space-x-8">
          <a href="https://www.linkedin.com/in/dhanush-maddineni-568925333" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold border-b border-editorial-text uppercase tracking-widest pb-1">LinkedIn</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold border-b border-editorial-text uppercase tracking-widest pb-1">GitHub</a>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Home />
            </motion.div>
          } />
          <Route path="/projects" element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Projects />
            </motion.div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

