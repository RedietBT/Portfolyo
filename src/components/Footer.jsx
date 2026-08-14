import React from 'react';
import { CV_DATA } from '../data/cvData';
import { ExternalLink } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-black/30 backdrop-blur-md relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-black mb-2 tracking-tighter">REDIET.</h2>
                    <p className="text-slate-500 text-sm">Built with React & Tailwind CSS.</p>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    {CV_DATA.repos.map((repo, idx) => (
                        <a
                            key={idx}
                            href={repo.link}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
                        >
                            {repo.name} <ExternalLink className="w-3 h-3" />
                        </a>
                    ))}
                </div>

            </div>
            <div className="text-center text-slate-400 mt-12 text-sm">
                © {new Date().getFullYear()} Rediet Berhanu Tadesse. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
