import React from 'react';
import { FixedSizeList as List } from 'react-window';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ExternalLink, Paperclip, Zap, Mail, Calendar, User } from 'lucide-react';
import { cn } from '../lib/utils';

const SearchResults = ({ results, onOpenInGmail, onOpenThread }) => {
    const ResultRow = ({ index, style }) => {
        const result = results[index];

        return (
            <div style={style} className="px-1">
                <div 
                    className={cn(
                        "group rounded-lg border border-transparent",
                        "hover:border-zinc-200 dark:hover:border-zinc-800",
                        "hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50",
                        "p-4 transition-all duration-200 cursor-pointer",
                        "animate-fade-in"
                    )}
                    style={{ animationDelay: `${index * 30}ms` }}
                >
                    {/* Header: Subject & Date */}
                    <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                            {/* Minimal avatar */}
                            <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                                <Mail className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className={cn(
                                    "text-sm font-medium truncate",
                                    result.is_decision 
                                        ? "text-zinc-900 dark:text-zinc-100" 
                                        : "text-zinc-700 dark:text-zinc-300"
                                )}>
                                    {result.subject || '(no subject)'}
                                </h3>
                                <div className="flex items-center gap-2 text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">
                                    <span className="truncate max-w-24">{result.sender?.split('<')[0].trim() || result.sender}</span>
                                    <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                                    <span>{result.date}</span>
                                </div>
                            </div>
                        </div>

                        {result.is_decision && (
                            <Badge variant="decision" className="shrink-0">
                                <Zap className="h-3 w-3 mr-1" />
                                Decision
                            </Badge>
                        )}
                    </div>

                    {/* Snippet */}
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed pl-11 line-clamp-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                        {result.snippet}
                    </p>

                    {/* Footer: Metadata & Actions */}
                    <div className="flex items-center justify-between pl-11 mt-2">
                        <div className="flex items-center gap-2">
                            {result.has_attachments && (
                                <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                                    <Paperclip className="h-3 w-3" />
                                    {result.attachment_names?.length || 0}
                                </span>
                            )}
                            <button
                                onClick={() => onOpenThread(result.thread_id)}
                                className="text-[11px] text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                            >
                                View thread
                            </button>
                        </div>

                        <button
                            onClick={() => onOpenInGmail(result.gmail_id)}
                            className={cn(
                                "inline-flex items-center gap-1 px-2.5 py-1",
                                "text-[11px] font-medium",
                                "text-zinc-500 dark:text-zinc-400",
                                "opacity-0 group-hover:opacity-100",
                                "hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-all duration-200"
                            )}
                        >
                            <ExternalLink className="h-3 w-3" />
                            Gmail
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="w-full">
            {/* Virtualized List */}
            <List
                height={window.innerHeight - 280}
                itemCount={results.length}
                itemSize={130}
                width="100%"
                className="overflow-x-hidden"
            >
                {ResultRow}
            </List>
        </div>
    );
};

export default SearchResults;
