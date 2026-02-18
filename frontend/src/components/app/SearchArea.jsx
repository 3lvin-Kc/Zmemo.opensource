import React from 'react';
import SearchBar from '../SearchBar';

const SearchArea = ({ onSearch, loading, totalEmails }) => {
    return (
        <div className="mb-6">
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 p-1">
                <SearchBar onSearch={onSearch} loading={loading} />
            </div>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-2 ml-1">
                Searching {totalEmails} indexed emails
            </p>
        </div>
    );
};

export default SearchArea;
