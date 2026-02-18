import React, { useState, useEffect, useRef } from 'react';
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
        <div className="group relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                <Search className={cn(
                    "h-4 w-4 transition-colors duration-200",
                    query ? "text-zinc-700 dark:text-zinc-200" : "text-zinc-400 dark:text-zinc-500"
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
                    "relative h-10 w-full pl-11 pr-11",
                    "bg-transparent",
                    "text-zinc-900 dark:text-zinc-100",
                    "placeholder:text-zinc-400 dark:placeholder:text-zinc-500",
                    "focus:outline-none focus:ring-0",
                    "text-sm"
                )}
                autoFocus
            />

            {loading ? (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                    <Loader2 className="h-4 w-4 text-zinc-400 animate-spin" />
                </div>
            ) : query && (
                <button
                    className="absolute right-3 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-zinc-400 transition-all duration-200 hover:text-zinc-600 dark:hover:text-zinc-300"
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
