import React, { useState, useEffect } from 'react';
import { Minus, Square, X, Maximize2 } from 'lucide-react';

function TitleBar() {
    const [isMaximized, setIsMaximized] = useState(false);

    useEffect(() => {
        window.electronAPI.isMaximized().then(setIsMaximized);

        window.electronAPI.onMaximizedChange((maximized) => {
            setIsMaximized(maximized);
        });
    }, []);

    const handleMinimize = () => {
        window.electronAPI.minimizeWindow();
    };

    const handleMaximize = () => {
        window.electronAPI.maximizeWindow();
    };

    const handleClose = () => {
        window.electronAPI.closeWindow();
    };

    return (
        <div className="h-10 bg-primary-950 flex items-center justify-between px-4 drag-region border-b border-accent-500/20">
            <div className="flex items-center gap-2 no-drag">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">M</span>
                </div>
                <span className="text-sm font-semibold text-primary-200">Mekan Bul</span>
            </div>

            <div className="flex items-center no-drag">
                <button
                    onClick={handleMinimize}
                    className="w-10 h-10 flex items-center justify-center text-primary-400 hover:text-primary-200 hover:bg-primary-800 transition-colors"
                    title="Küçült"
                >
                    <Minus className="w-4 h-4" />
                </button>
                <button
                    onClick={handleMaximize}
                    className="w-10 h-10 flex items-center justify-center text-primary-400 hover:text-primary-200 hover:bg-primary-800 transition-colors"
                    title={isMaximized ? "Geri Al" : "Büyüt"}
                >
                    {isMaximized ? (
                        <Maximize2 className="w-4 h-4" />
                    ) : (
                        <Square className="w-3.5 h-3.5" />
                    )}
                </button>
                <button
                    onClick={handleClose}
                    className="w-10 h-10 flex items-center justify-center text-primary-400 hover:text-white hover:bg-accent-500 transition-colors"
                    title="Kapat"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

export default TitleBar;
