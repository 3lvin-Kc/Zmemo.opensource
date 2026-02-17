import React, { useState, useEffect, useRef } from 'react';
import { Mail, BarChart3, Link2, User, LogOut, ChevronUp, Inbox, Zap, Search, HelpCircle } from 'lucide-react';
import SyncStatus from './SyncStatus';
import { Separator } from './ui/separator';
import { cn } from '../lib/utils';
import logo from '../assets/icon.png';

const Sidebar = ({ status, stats, onSync, onConnect, onDisconnect, filters, onFiltersChange, onShowStats, activeTab, onTabChange }) => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="w-60 h-screen bg-zinc-50/50 dark:bg-zinc-950/50 border-r border-zinc-200/50 dark:border-zinc-800/50 flex flex-col fixed left-0 top-0 z-10 backdrop-blur-sm">
            {/* App Branding */}
            <div className="p-4 border-b border-zinc-200/50 dark:border-zinc-800/50">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg overflow-hidden flex items-center justify-center">
                        <img src={logo} alt="Zmemo Logo" className="h-full w-full object-cover" />
                    </div>
                    <div>
                        <h1 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Zmemo</h1>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-500">Local Search Engine</p>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="px-3 py-2">
                <div className="flex gap-1 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-lg">
                    <button
                        onClick={() => onTabChange('view')}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded-md transition-all",
                            activeTab === 'view'
                                ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                        )}
                    >
                        <Search className="h-3.5 w-3.5" />
                        View
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-4">
                {/* Connection & Status */}
                <section className="space-y-2">
                    <h2 className="px-1 text-[10px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.1em]">Status</h2>
                    <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200/50 dark:border-zinc-800/50 p-3">
                        <SyncStatus
                            status={status}
                            stats={stats}
                            onSync={onSync}
                            onConnect={onConnect}
                            compact
                        />
                    </div>
                </section>

                {/* Stats */}
                <section className="space-y-2">
                    <h2 className="px-1 text-[10px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.1em]">Overview</h2>
                    <div className="grid grid-cols-2 gap-2">
                        <StatCard
                            icon={<Inbox className="h-3.5 w-3.5" />}
                            label="Indexed"
                            value={stats?.total_emails?.toLocaleString() || 0}
                        />
                        <StatCard
                            icon={<Zap className="h-3.5 w-3.5" />}
                            label="Decisions"
                            value={stats?.decision_emails?.toLocaleString() || 0}
                        />
                    </div>
                    <button
                        onClick={onShowStats}
                        className={cn(
                            "w-full flex items-center justify-center gap-2 px-3 py-2",
                            "text-xs font-medium text-zinc-600 dark:text-zinc-400",
                            "bg-white dark:bg-zinc-900 rounded-lg",
                            "border border-zinc-200/50 dark:border-zinc-800/50",
                            "hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                            "transition-colors duration-200"
                        )}
                    >
                        <BarChart3 className="h-3.5 w-3.5" />
                        View Statistics
                    </button>
                    <button
                        onClick={() => onTabChange('how-it-works')}
                        className={cn(
                            "w-full flex items-center justify-center gap-2 px-3 py-2",
                            "text-xs font-medium text-zinc-600 dark:text-zinc-400",
                            "bg-white dark:bg-zinc-900 rounded-lg",
                            "border border-zinc-200/50 dark:border-zinc-800/50",
                            "hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                            "transition-colors duration-200",
                            activeTab === 'how-it-works'
                                ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                                : ""
                        )}
                    >
                        <HelpCircle className="h-3.5 w-3.5" />
                        How It Works
                    </button>
                    {!status?.is_connected && status?.total_emails > 0 && (
                        <button
                            onClick={onConnect}
                            className={cn(
                                "w-full flex items-center justify-center gap-2 px-3 py-2",
                                "text-xs font-medium text-zinc-600 dark:text-zinc-400",
                                "bg-white dark:bg-zinc-900 rounded-lg",
                                "border border-zinc-200/50 dark:border-zinc-800/50",
                                "hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                                "transition-colors duration-200"
                            )}
                        >
                            <Link2 className="h-3.5 w-3.5" />
                            Reconnect
                        </button>
                    )}
                </section>
            </div>

            {/* Footer - Profile */}
            <div className="p-2 border-t border-zinc-200/50 dark:border-zinc-800/50" ref={profileRef}>
                <div className="relative">
                    {isProfileOpen && (
                        <div className="absolute bottom-full left-0 right-0 mb-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-lg p-3 animate-slide-up">
                            <div className="space-y-2">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">Account</p>
                                    <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 truncate" title={status?.email_address}>
                                        {status?.email_address || 'Not Connected'}
                                    </p>
                                </div>

                                <div className="space-y-1">
                                    <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">Status</p>
                                    <div className="flex items-center gap-2">
                                        <div className={cn(
                                            "h-1.5 w-1.5 rounded-full",
                                            status?.is_connected
                                                ? status?.status === 'running'
                                                    ? "bg-amber-500 animate-pulse"
                                                    : "bg-emerald-500"
                                                : "bg-zinc-400"
                                        )} />
                                        <span className="text-xs text-zinc-600 dark:text-zinc-400">
                                            {status?.status === 'running' ? 'Syncing...' :
                                                status?.is_connected ? 'Connected' : 'Disconnected'}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        onDisconnect();
                                        setIsProfileOpen(false);
                                    }}
                                    disabled={!status?.is_connected}
                                    className={cn(
                                        "w-full flex items-center justify-center gap-2 px-3 py-2",
                                        "text-xs font-medium text-red-600 dark:text-red-400",
                                        "hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md",
                                        "transition-colors",
                                        "disabled:opacity-50 disabled:cursor-not-allowed"
                                    )}
                                >
                                    <LogOut className="h-3.5 w-3.5" />
                                    Disconnect
                                </button>
                            </div>
                        </div>
                    )}

                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className={cn(
                            "w-full flex items-center gap-3 p-2 rounded-lg transition-all duration-200",
                            isProfileOpen ? "bg-zinc-100 dark:bg-zinc-800" : "hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
                        )}
                    >
                        <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center">
                            <User className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                            <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 truncate">
                                {status?.email_address ? status.email_address.split('@')[0] : 'Guest'}
                            </p>
                            <p className="text-[10px] text-zinc-500 dark:text-zinc-500">
                                {status?.is_connected ? 'Connected' : 'Offline'}
                            </p>
                        </div>
                        <ChevronUp className={cn("h-4 w-4 text-zinc-400 transition-transform duration-200", isProfileOpen && "rotate-180")} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200/50 dark:border-zinc-800/50 p-3">
        <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 mb-1">
            {icon}
            <span className="text-[10px] font-medium">{label}</span>
        </div>
        <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {value}
        </div>
    </div>
);

export default Sidebar;
