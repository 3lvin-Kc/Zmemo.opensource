import React, { useEffect, useState } from 'react';
import { cn } from '../lib/utils'; // Assuming you have a utility for class names

const SplashScreen = ({ onFinish }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Start fade out after 2.5 seconds
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 2500);

        // Notify parent that animation is done after fade out transition (e.g., 500ms)
        const cleanupTimer = setTimeout(() => {
            onFinish();
        }, 3000);

        return () => {
            clearTimeout(timer);
            clearTimeout(cleanupTimer);
        };
    }, [onFinish]);

    return (
        <div
            className={cn(
                "fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-700 ease-in-out",
                isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
        >
            <div className="text-center space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary font-mono lowercase">
                    your data : your machine
                </h1>
                <div className="h-1 w-24 bg-primary/20 mx-auto rounded-full overflow-hidden">
                    <div className="h-full bg-primary animate-progress-indeterminate origin-left" />
                </div>
            </div>

            <div className="absolute bottom-8 text-xs text-muted-foreground font-mono">
                initializing local environment...
            </div>

            <style>{`
                @keyframes progress-indeterminate {
                    0% { transform: translateX(-100%); }
                    50% { transform: translateX(0%); }
                    100% { transform: translateX(100%); }
                }
                .animate-progress-indeterminate {
                    animation: progress-indeterminate 1.5s infinite linear;
                }
            `}</style>
        </div>
    );
};

export default SplashScreen;
