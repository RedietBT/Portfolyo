import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ darkMode, setDarkMode }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-card px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xl font-black tracking-tighter text-primary"
                >
                    REDIET.
                </motion.div>

                <div className="flex items-center gap-6">
                    <ul className="hidden md:flex items-center gap-6 text-sm font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-400">
                        <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
                        <li><a href="#experience" className="hover:text-primary transition-colors">Experience</a></li>
                        <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
                    </ul>

                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                    >
                        {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
