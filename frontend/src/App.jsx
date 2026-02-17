import React, { useState, useEffect, useCallback } from 'react';
import { invoke } from '@tauri-apps/api/tauri';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import Sidebar from './components/Sidebar';
import ThreadView from './components/ThreadView';
import StatsPanel from './components/StatsPanel';
import HowItWorks from './components/HowItWorks';
import { Lock, AlertCircle, Search } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import SplashScreen from './components/SplashScreen';

function App() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [syncStatus, setSyncStatus] = useState(null);
    const [stats, setStats] = useState(null);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        sender: '',
        domain: '',
        date_from: '',
        date_to: '',
        has_attachments: false,
        is_decision: false
    });

    const [currentQuery, setCurrentQuery] = useState('');
    const [showSplash, setShowSplash] = useState(true);
    const [openThread, setOpenThread] = useState(null);
    const [showStats, setShowStats] = useState(false);
    const [activeTab, setActiveTab] = useState('view'); // 'view' or 'how-it-works'

    useEffect(() => {
        // Start backend on app launch
        invoke('start_backend')
            .then(() => {
                console.log('Backend started successfully');
                setError(null);
            })
            .catch(err => {
                console.error('Backend startup error:', err);
                // Don't set error immediately - the backend might already be running
                // Let the fetchSyncStatus call determine if there's actually a problem
            });

        // Poll sync status every 5 seconds
        const interval = setInterval(fetchSyncStatus, 5000);
        fetchSyncStatus();

        return () => clearInterval(interval);
    }, []);

    const fetchSyncStatus = async () => {
        try {
            const response = await invoke('get_sync_status');
            const status = JSON.parse(response);
            setSyncStatus(status);
            setStats({
                total_emails: status.total_emails || 0,
                decision_emails: status.decision_emails || 0,
                last_sync: status.last_sync
            });
            // Clear any previous backend connection errors
            setError(null);
        } catch (error) {
            console.warn('Backend polling error:', error);
            // Only set error if we haven't successfully connected yet
            if (!syncStatus) {
                setError('Connection issue detected. Please check your Gmail authentication.');
            }
        }
    };

    const handleSearch = useCallback(async (query) => {
        setCurrentQuery(query);
        if (!query.trim()) {
            setResults([]);
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const response = await invoke('search_emails', {
                query: {
                    query: query,
                    filters: filters,
                    limit: 50
                }
            });
            const data = JSON.parse(response);
            setResults(data.results || []);
        } catch (error) {
            console.error('Search failed:', error);
            setError('Search failed. Please try again or check your connection.');
            setResults([]);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    const handleStartSync = async () => {
        try {
            await invoke('start_sync');
            fetchSyncStatus();
        } catch (error) {
            console.error('Sync failed:', error);
            setError('Failed to start synchronization.');
        }
    };

    const handleConnectGmail = async () => {
        setError(null);
        try {
            await invoke('connect_gmail');
            await handleStartSync();
        } catch (error) {
            console.error('Connection error:', error);
            setError('Failed to connect Gmail. Please ensure you have configured your credentials correctly.');
        }
    };

    const handleDisconnect = async () => {
        try {
            await invoke('disconnect_gmail');
            fetchSyncStatus(); // Refresh status to show disconnected
        } catch (error) {
            console.error('Disconnect failed:', error);
            setError('Failed to disconnect Gmail.');
        }
    };

    const handleOpenInGmail = (gmailId) => {
        const url = `https://mail.google.com/mail/u/0/#all/${gmailId}`;
        window.open(url, '_blank');
    };

    return (
        <div className="flex min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
            {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

            {/* Fixed Sidebar */}
            <Sidebar
                status={syncStatus}
                stats={stats}
                onSync={handleStartSync}
                onConnect={handleConnectGmail}
                onDisconnect={handleDisconnect}
                filters={filters}
                onFiltersChange={setFilters}
                onShowStats={() => setShowStats(true)}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            {/* Main Content Area */}
            <main className="flex-1 ml-60 min-h-screen bg-zinc-50/30 dark:bg-zinc-950/30">
                <div className="max-w-3xl mx-auto px-6 py-8">
                    {/* Show HowItWorks when that tab is active */}
                    {activeTab === 'how-it-works' ? (
                        <HowItWorks />
                    ) : (
                        <>
                            {/* Error Display */}
                            {error && (
                                <div className="mb-6 p-3 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-lg animate-slide-down">
                                    <div className="flex items-start gap-2.5">
                                        <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs text-red-700 dark:text-red-300">{error}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Search Bar area */}
                            <div className="mb-6">
                                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 p-1">
                                    <SearchBar onSearch={handleSearch} loading={loading} />
                                </div>
                                <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-2 ml-1">
                                    Searching {stats?.total_emails?.toLocaleString() || 0} indexed emails
                                </p>
                            </div>

                            {/* Results area */}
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
                                            onOpenInGmail={handleOpenInGmail}
                                            onOpenThread={setOpenThread}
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
                        </>
                    )}
                </div>
            </main>
            
            {/* ThreadView Modal */}
            {openThread && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
                    <ThreadView
                        threadId={openThread}
                        onClose={() => setOpenThread(null)}
                        onOpenInGmail={(id) => {
                            window.open(`https://mail.google.com/mail/u/0/#all/${id}`, '_blank')
                        }}
                    />
                </div>
            )}
            
            {/* StatsPanel Modal */}
            {showStats && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
                    <StatsPanel onClose={() => setShowStats(false)} />
                </div>
            )}
        </div>
    );
}

export default App;
