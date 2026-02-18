import React from 'react';
import { Search } from 'lucide-react';
import SearchResults from '../SearchResults';

const ResultsColumn = ({
    loading,
    results,
    currentQuery,
    onOpenInGmail,
    onOpenThread,
    activeThread
}) => {
    return (
        <div className="flex-1 max-w-2xl">
            <div className="relative min-h-[300px]">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16">
                        <div className="w-6 h-6 border border-zinc-200 dark:border-zinc-700 border-t-zinc-500 rounded-full animate-spin mb-3" />
                        <p className="text-xs text-zinc-400 dark:text-zinc-500">Scanning...</p>
                    </div>
                ) : results.length > 0 ? (
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50">
                        <SearchResults
                            results={results}
                            onOpenInGmail={onOpenInGmail}
                            onOpenThread={onOpenThread}
                            activeThread={activeThread}
                        />
                    </div>
                ) : currentQuery ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                            <Search className="h-5 w-5 text-zinc-400" />
                        </div>
                        <div className="max-w-xs">
                            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">No results found</h3>
                            <p className="text-xs text-zinc-400 dark:text-zinc-500">
                                Try different keywords
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                            <Search className="h-5 w-5 text-zinc-400" />
                        </div>
                        <div className="max-w-xs">
                            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Start searching</h3>
                            <p className="text-xs text-zinc-400 dark:text-zinc-500">
                                Enter a query above to search your emails
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResultsColumn;
