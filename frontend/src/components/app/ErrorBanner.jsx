import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorBanner = ({ error }) => {
    return (
        <div className="mb-6 p-3 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-lg animate-slide-down">
            <div className="flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                    <p className="text-xs text-red-700 dark:text-red-300">{error}</p>
                </div>
            </div>
        </div>
    );
};

export default ErrorBanner;
