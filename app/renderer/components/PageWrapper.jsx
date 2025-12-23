import React from 'react';
import { motion } from 'framer-motion';

function PageWrapper({ children, title, subtitle, action }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page-container h-full"
        >
            {(title || subtitle || action) && (
                <div className="flex items-center justify-between mb-6">
                    <div>
                        {title && (
                            <h1 className="text-2xl font-bold text-primary-100">{title}</h1>
                        )}
                        {subtitle && (
                            <p className="text-primary-400 mt-1">{subtitle}</p>
                        )}
                    </div>
                    {action && (
                        <div>{action}</div>
                    )}
                </div>
            )}

            {children}
        </motion.div>
    );
}

export default PageWrapper;
