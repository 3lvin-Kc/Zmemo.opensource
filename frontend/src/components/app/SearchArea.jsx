import React from 'react';
import SearchBar from '../SearchBar';

const SearchArea = ({ onSearch, loading, totalEmails }) => {
    return (
        <div className="px-1">
            <SearchBar onSearch={onSearch} loading={loading} />
            <p className="mt-1.5 pl-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                Searching {totalEmails} indexed emails
            </p>
        </div>
    );
};

export default SearchArea;
