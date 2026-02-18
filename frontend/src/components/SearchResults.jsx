import React from 'react';
import { FixedSizeList as List } from 'react-window';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ExternalLink, Paperclip, Zap, Mail, Calendar, User, Star, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

const SearchResults = ({ results, onOpenInGmail, onOpenThread, activeThread }) => {
    const ResultRow = ({ index, style }) => {
        const result = results[index];

        return (
            <div style={style} className="px-3 py-2">
                <div
                    className={cn(
                        "rounded-xl border border-zinc-200/50 dark:border-zinc-700/50",
                        "bg-white dark:bg-zinc-900/50",
                        "p-5 shadow-sm hover:shadow-md transition-all duration-200",
                        "animate-fade-in backdrop-blur-sm",
                        "hover:border-zinc-300/70 dark:hover:border-zinc-600/70",
                        activeThread === result.thread_id 
                            ? "border-amber-300/70 dark:border-amber-600/70 bg-amber-50/50 dark:bg-amber-950/20 shadow-amber-100/50 dark:shadow-amber-900/20" 
                            : ""
                    )}
                    style={{ animationDelay: `${index * 30}ms` }}
                >
                    {/* Header: Subject & Date */}
                    <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                            {/* Enhanced avatar */}
                            <div className={cn(
                                "h-10 w-10 rounded-full flex items-center justify-center shrink-0 transition-colors",
                                result.is_decision 
                                    ? "bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-800/30 border border-amber-200/50 dark:border-amber-700/50"
                                    : "bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700 border border-zinc-200/50 dark:border-zinc-700/50"
                            )}>
                                {result.is_decision ? (
                                    <Zap className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                                ) : (
                                    <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                                )}
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className={cn(
                                        "text-base font-semibold truncate transition-colors",
                                        result.is_decision
                                            ? "text-zinc-900 dark:text-zinc-100"
                                            : "text-zinc-800 dark:text-zinc-200"
                                    )}>
                                        {result.subject || '(no subject)'}
                                    </h3>
                                    {result.is_decision && (
                                        <Badge variant="secondary" className="text-xs px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-700">
                                            <Zap className="h-3 w-3 mr-1" />
                                            Decision
                                        </Badge>
                                    )}
                                </div>
                                <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                                    <div className="flex items-center gap-1.5">
                                        <User className="h-3 w-3" />
                                        <span className="truncate max-w-32 font-medium">{result.sender?.split('<')[0].trim() || result.sender}</span>
                                    </div>
                                    <Separator orientation="vertical" className="h-3" />
                                    <div className="flex items-center gap-1.5">
                                        <Calendar className="h-3 w-3" />
                                        <span>{result.date}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Snippet */}
                    <div className="mb-4 pl-13">
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-3">
                            <span 
                                dangerouslySetInnerHTML={{ __html: result.snippet }}
                                className="highlighted-text"
                            />
                        </p>
                    </div>

                    {/* Enhanced Footer: Metadata & Actions */}
                    <div className="flex items-center justify-between pl-13">
                        <div className="flex items-center gap-3">
                            {result.has_attachments && (
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-lg border border-zinc-200 dark:border-zinc-700">
                                    <Paperclip className="h-3 w-3" />
                                    {result.attachment_names?.length || 0}
                                </div>
                            )}
                            <button
                                onClick={() => onOpenThread(result.thread_id)}
                                className={cn(
                                    "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium",
                                    "bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300",
                                    "hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-all duration-200",
                                    "border border-zinc-200 dark:border-zinc-700"
                                )}
                            >
                                <Mail className="h-3 w-3" />
                                View thread
                            </button>
                        </div>

                        <button
                            onClick={() => onOpenInGmail(result.gmail_id)}
                            className={cn(
                                "inline-flex items-center gap-2 px-3 py-1.5",
                                "text-xs font-medium",
                                "text-zinc-500 dark:text-zinc-400",
                                "bg-white dark:bg-zinc-900",
                                "border border-zinc-200 dark:border-zinc-700",
                                "hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-600 dark:hover:text-zinc-300",
                                "rounded-lg transition-all duration-200 shadow-sm hover:shadow"
                            )}
                        >
                            <ExternalLink className="h-3 w-3" />
                            Open in Gmail
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    if (!results || results.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="h-16 w-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
                    <Mail className="h-8 w-8 text-zinc-400 dark:text-zinc-500" />
                </div>
                <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                    No emails found
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md">
                    Try adjusting your search terms or filters to find what you're looking for.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Results header */}
            <div className="px-3 py-4 border-b border-zinc-200/50 dark:border-zinc-700/50">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                        Search Results
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                        <span>{results.length}</span>
                        <span>emails found</span>
                    </div>
                </div>
            </div>

            {/* Enhanced Virtualized List */}
            <div className="px-3 py-4">
                <List
                    height={window.innerHeight - 280}
                    itemCount={results.length}
                    itemSize={220} // Increased from 160 to 220 for better spacing
                    width="100%"
                    className="overflow-x-auto"
                >
                    {ResultRow}
                </List>
            </div>
        </div>
    );
};

export default SearchResults;
