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
        <div className="min-w-0">
            <div className="relative min-h-[420px] px-1">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-24">
                        <div className="mb-3 h-6 w-6 animate-spin rounded-full border border-zinc-200 border-t-zinc-500" />
                        <p className="text-xs text-zinc-500">Scanning mailbox...</p>
                    </div>
                ) : results.length > 0 ? (
                    <SearchResults
                        results={results}
                        onOpenInGmail={onOpenInGmail}
                        onOpenThread={onOpenThread}
                        activeThread={activeThread}
                    />
                ) : currentQuery ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100">
                            <Search className="h-5 w-5 text-zinc-400" />
                        </div>
                        <div className="max-w-xs">
                            <h3 className="mb-1 text-sm font-semibold text-zinc-800">No results found</h3>
                            <p className="text-xs text-zinc-500">
                                Try different keywords
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100">
                            <Search className="h-5 w-5 text-zinc-400" />
                        </div>
                        <div className="max-w-xs">
                            <h3 className="mb-1 text-sm font-semibold text-zinc-800">Start searching</h3>
                            <p className="text-xs text-zinc-500">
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
