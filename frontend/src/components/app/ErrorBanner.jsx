import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorBanner = ({ error }) => {
    return (
        <div className="rounded-2xl border border-red-200/70 bg-red-50/90 p-4 shadow-sm animate-slide-down dark:border-red-900/50 dark:bg-red-950/30">
            <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                <div>
                    <p className="text-sm font-medium text-red-700 dark:text-red-300">Something went wrong</p>
                    <p className="mt-1 text-xs text-red-700/90 dark:text-red-300/90">{error}</p>
                </div>
            </div>
        </div>
    );
};

export default ErrorBanner;
