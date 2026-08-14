import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CV_DATA } from '../data/cvData';

const Experience = () => {
    const [showCerts, setShowCerts] = useState(false);

    return (
        <section id="experience" className="py-24 px-6 relative z-10 w-full bg-slate-100/50 dark:bg-slate-900/50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                        MY <span className="text-primary">EXPERIENCE</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                        A journey through my professional and academic roles. I've left placeholders for certificates to be added later.
                    </p>
                </motion.div>

                <div className="space-y-12">
                    {CV_DATA.experience.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="glass-card rounded-3xl p-8 md:p-10 flex flex-col lg:flex-row gap-10 items-center overflow-hidden group"
                        >
                            <div className="flex-1 w-full order-2 lg:order-1">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex flex-col items-center justify-center text-primary font-black">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold">{exp.role}</h3>
                                        <p className="text-primary font-semibold">{exp.company}</p>
                                    </div>
                                </div>

                                <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                                    {exp.bullets.map((b, i) => (
                                        <li key={i} className="flex gap-3">
                                            <span className="w-2 h-2 mt-2 rounded-full bg-primary flex-shrink-0" />
                                            <span className="leading-relaxed">{b}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Certificate Placeholder */}
                            <div className="w-full lg:w-2/5 aspect-[4/3] rounded-2xl border-4 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-black/50 flex flex-col items-center justify-center text-slate-500 overflow-hidden relative order-1 lg:order-2 group-hover:border-primary/50 transition-colors">
                                {exp.image ? (
                                    <img src={exp.image} alt={exp.role} className="w-full h-full object-cover relative z-10" />
                                ) : (
                                    <span className="font-semibold text-lg max-w-[200px] text-center px-4 relative z-10">
                                        {exp.imagePlaceholder}
                                    </span>
                                )}
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Certificates Section */}
                <div className="mt-16 text-center">
                    <button
                        onClick={() => setShowCerts(!showCerts)}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-all hover:-translate-y-1"
                    >
                        {showCerts ? "Hide Additional Certificates" : "See More Certificates"}
                        {showCerts ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-primary" />}
                    </button>

                    <AnimatePresence>
                        {showCerts && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden mt-10"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
                                    {CV_DATA.certificates.map((cert, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="glass-card rounded-2xl overflow-hidden aspect-[4/3] relative group flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-black/50"
                                        >
                                            {cert.image ? (
                                                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover relative z-10 block" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                                            ) : null}
                                            <span className="font-semibold text-slate-500 absolute inset-0 flex items-center justify-center p-4 text-center z-0">
                                                {cert.imagePlaceholder}
                                            </span>
                                            <div className="absolute inset-0 bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                                                <span className="text-white font-bold">{cert.title}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default Experience;
