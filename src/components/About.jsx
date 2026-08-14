import React from 'react';
import { motion } from 'framer-motion';
import { CV_DATA } from '../data/cvData';

const About = () => {
    return (
        <section id="about" className="py-24 px-6 relative z-10 w-full">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Left Side: About & Education */}
                <div className="space-y-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-black mb-6">ABOUT <span className="text-primary">ME</span></h2>
                        <div className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed whitespace-pre-line">
                            {CV_DATA.about}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 rounded-3xl border-l-4 border-l-primary"
                    >
                        <h3 className="text-2xl font-bold mb-6">Education & Languages</h3>
                        {CV_DATA.education.map((edu, idx) => (
                            <div key={idx} className="mb-6">
                                <h4 className="text-xl font-bold text-slate-800 dark:text-slate-200">{edu.institution}</h4>
                                <p className="text-primary font-semibold mb-2">{edu.period}</p>
                                <p className="font-medium">{edu.degree}</p>
                                <p className="text-slate-500 font-mono mt-2">{edu.details}</p>
                            </div>
                        ))}
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                            <h4 className="font-bold mb-3">Languages</h4>
                            <ul className="flex flex-wrap gap-4">
                                {CV_DATA.languages.map((lang, idx) => (
                                    <li key={idx} className="px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-sm font-semibold">
                                        {lang}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Skills */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-black mb-8 text-right">MY <span className="text-primary">SKILLS</span></h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {CV_DATA.skills.map((skill, idx) => {
                            const Icon = skill.iconIcon;
                            return (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.05 }}
                                    className="glass-card p-5 rounded-2xl flex flex-col gap-3 group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-1 text-sm">{skill.category}</h4>
                                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-snug">{skill.text}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default About;
