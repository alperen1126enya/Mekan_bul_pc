import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function Navbar({ title, backLink, children }) {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between py-4"
        >
            <div className="flex items-center gap-4">
                {backLink && (
                    <Link
                        to={backLink}
                        className="flex items-center gap-1 text-primary-400 hover:text-primary-200 transition-colors"
                    >
                        <ArrowRight className="w-5 h-5 rotate-180" />
                        <span>Geri</span>
                    </Link>
                )}
                {title && (
                    <h2 className="text-xl font-semibold text-primary-100">{title}</h2>
                )}
            </div>
            {children && (
                <div className="flex items-center gap-3">
                    {children}
                </div>
            )}
        </motion.nav>
    );
}

export default Navbar;
