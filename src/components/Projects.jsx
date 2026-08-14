import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { CV_DATA } from '../data/cvData';

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6 relative z-10 w-full">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                        FEATURED <span className="text-primary">PROJECTS</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                        Showcasing real-world applications, emphasizing clean architecture, backend systems, and modern web platforms.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {CV_DATA.projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="glass-card rounded-3xl overflow-hidden flex flex-col group relative hover:-translate-y-2 transition-transform duration-500"
                        >
                            {/* Image Placeholder */}
                            <div className="w-full aspect-video bg-slate-200 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                {project.image ? (
                                    <img src={project.image} alt={project.title} className="w-full h-full object-cover relative z-10" />
                                ) : (
                                    <span className="font-semibold text-slate-500 relative z-10 px-4 text-center">
                                        {project.imagePlaceholder}
                                    </span>
                                )}

                                {/* Overlay hover effect */}
                                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                <ul className="space-y-2 text-slate-600 dark:text-slate-400 mb-6 flex-1 text-sm md:text-base">
                                    {project.bullets.map((b, i) => (
                                        <li key={i} className="flex gap-2">
                                            <span className="text-primary mt-1.5">•</span>
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
                                    {project.link && (
                                        <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors">
                                            Visit Site <ExternalLink className="w-4 h-4" />
                                        </a>
                                    )}
                                    {project.githubLink && (
                                        <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-bold hover:bg-slate-700 transition-colors">
                                            GitHub <FiGithub className="w-4 h-4" />
                                        </a>
                                    )}
                                    {project.links && project.links.map((link, lIdx) => (
                                        <a key={lIdx} href={link} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-sm font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                                            Link {lIdx + 2} <ExternalLink className="w-4 h-4" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
