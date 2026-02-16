import React, { useState, useEffect, useRef } from 'react';
import { Input } from './ui/input';
import { X, Search, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const SearchBar = ({ onSearch, loading }) => {
    const [query, setQuery] = useState('');
    const debounceTimer = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            onSearch(query);
        }, 200);

        return () => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, [query, onSearch]);

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            setQuery('');
            inputRef.current?.focus();
        }
    };

    return (
        <div className="relative group">
            {/* Subtle glow effect on focus */}
            <div className={cn(
                "absolute -inset-0.5 rounded-xl opacity-0 transition-all duration-300",
                "bg-gradient-to-r from-zinc-200 via-zinc-300 to-zinc-200",
                "dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-700",
                query && "opacity-100",
                loading && "opacity-50"
            )} />
            
            {/* Search icon */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                <Search className={cn(
                    "h-4 w-4 transition-colors duration-200",
                    query ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-400 dark:text-zinc-500"
                )} />
            </div>
            
            <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search emails..."
                className={cn(
                    "relative w-full h-12 pl-11 pr-11 rounded-xl",
                    "bg-zinc-50 dark:bg-zinc-900/50",
                    "border border-zinc-200 dark:border-zinc-800",
                    "text-zinc-900 dark:text-zinc-100",
                    "placeholder:text-zinc-400 dark:placeholder:text-zinc-500",
                    "focus:outline-none focus:ring-0 focus:border-zinc-300 dark:focus:border-zinc-700",
                    "transition-all duration-200",
                    "text-sm font-medium",
                    query && "bg-white dark:bg-zinc-900"
                )}
                autoFocus
            />
            
            {loading ? (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                    <Loader2 className="h-4 w-4 text-zinc-400 animate-spin" />
                </div>
            ) : query && (
                <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-7 w-7 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
};

export default SearchBar;
