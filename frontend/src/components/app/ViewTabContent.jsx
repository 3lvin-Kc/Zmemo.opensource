import React from 'react';
import ErrorBanner from './ErrorBanner';
import SearchArea from './SearchArea';
import ResultsColumn from './ResultsColumn';

const ViewTabContent = ({
    error,
    stats,
    onSearch,
    loading,
    results,
    currentQuery,
    onOpenInGmail,
    onOpenThread,
    openThread
}) => {
    return (
        <div className="space-y-6">
            

            {error && <ErrorBanner error={error} />}

            <SearchArea
                onSearch={onSearch}
                loading={loading}
                totalEmails={stats?.total_emails?.toLocaleString() || 0}
            />

            <div className="grid gap-6">
                <ResultsColumn
                    loading={loading}
                    results={results}
                    currentQuery={currentQuery}
                    onOpenInGmail={onOpenInGmail}
                    onOpenThread={onOpenThread}
                    activeThread={openThread}
                />
            </div>
        </div>
    );
};

export default ViewTabContent;
