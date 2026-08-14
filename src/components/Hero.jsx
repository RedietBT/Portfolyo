import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { CV_DATA } from '../data/cvData';

const Hero = () => {
    return (
        <section className="min-h-screen pt-24 flex items-center relative overflow-hidden px-6">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[20%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-primary/20 blur-[100px] mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-purple-500/20 blur-[100px] mix-blend-multiply dark:mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6 text-center lg:text-left"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1.5 rounded-full glass-card text-primary font-bold text-sm tracking-widest mb-4"
                    >
                        AVAILABLE FOR HIRE
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1]">
                        HI, I'M <br className="hidden lg:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                            REDIET BERHANU
                        </span>
                    </h1>
                    <h2 className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-400">
                        {CV_DATA.title}
                    </h2>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start text-sm">
                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {CV_DATA.contact.location}</span>
                        <span className="hidden sm:block text-slate-300 dark:text-slate-700">|</span>
                        <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> {CV_DATA.contact.phone}</span>
                        <span className="hidden sm:block text-slate-300 dark:text-slate-700">|</span>
                        <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> {CV_DATA.contact.email}</span>
                    </div>

                    <div className="flex items-center gap-4 pt-6 justify-center lg:justify-start">
                        <a href="#projects" className="px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary-dark transition-all hover:scale-105 active:scale-95">
                            View Work
                        </a>
                        <div className="flex gap-3">
                            <a href={CV_DATA.contact.github} target="_blank" rel="noreferrer" className="p-4 glass-card rounded-xl hover:text-primary transition-all hover:scale-110">
                                <FiGithub className="w-6 h-6" />
                            </a>
                            <a href={CV_DATA.contact.linkedin} target="_blank" rel="noreferrer" className="p-4 glass-card rounded-xl hover:text-primary transition-all hover:scale-110">
                                <FiLinkedin className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="relative mx-auto w-full max-w-md aspect-square perspective-1000"
                >
                    <div className="w-full h-full rounded-[3rem] overflow-hidden border-8 border-white dark:border-slate-900 shadow-2xl relative rotate-3 hover:rotate-0 transition-transform duration-500 ease-out flex items-center justify-center bg-slate-100 dark:bg-slate-800">
                        <img
                            src="/images/photo.png"
                            alt={CV_DATA.name}
                            className="w-full h-full object-cover z-10"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                        <div className="text-center p-8 text-slate-400 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl w-4/5 h-4/5 flex-col items-center justify-center hidden z-0">
                            <span className="font-semibold text-lg">Your Photo Here</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
