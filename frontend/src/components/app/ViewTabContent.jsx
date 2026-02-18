import React from 'react';
import ErrorBanner from './ErrorBanner';
import SearchArea from './SearchArea';
import ResultsColumn from './ResultsColumn';
import ThreadColumn from './ThreadColumn';

const ViewTabContent = ({
    error,
    stats,
    onSearch,
    loading,
    results,
    currentQuery,
    onOpenInGmail,
    onOpenThread,
    openThread,
    threadLoading,
    threadContent,
    onCloseThread
}) => {
    return (
        <>
            {error && <ErrorBanner error={error} />}

            <SearchArea
                onSearch={onSearch}
                loading={loading}
                totalEmails={stats?.total_emails?.toLocaleString() || 0}
            />

            <div className="flex gap-6">
                <ResultsColumn
                    loading={loading}
                    results={results}
                    currentQuery={currentQuery}
                    onOpenInGmail={onOpenInGmail}
                    onOpenThread={onOpenThread}
                    activeThread={openThread}
                />
                <ThreadColumn
                    threadLoading={threadLoading}
                    threadContent={threadContent}
                    onCloseThread={onCloseThread}
                />
            </div>
        </>
    );
};

export default ViewTabContent;
