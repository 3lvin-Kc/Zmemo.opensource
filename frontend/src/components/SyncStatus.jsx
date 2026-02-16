import React from 'react';
import { Button } from './ui/button';
import { RefreshCw, CheckCircle2, AlertCircle, Clock, Link2, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';

const SyncStatus = ({ status, stats, onSync, onConnect, compact }) => {
    const isConnected = status?.is_connected || false;
    const isSyncing = status?.status === 'running';

    if (!isConnected) {
        return (
            <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs">
                    <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">Ready to connect</span>
                </div>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500">
                    Connect your Gmail account to begin local indexing.
                </p>

                <button
                    onClick={onConnect}
                    className={cn(
                        "w-full h-8 rounded-lg",
                        "bg-zinc-900 dark:bg-zinc-100",
                        "text-zinc-100 dark:text-zinc-900",
                        "text-xs font-medium",
                        "hover:bg-zinc-800 dark:hover:bg-zinc-200",
                        "transition-colors duration-200",
                        "flex items-center justify-center gap-1.5"
                    )}
                >
                    <Link2 className="h-3.5 w-3.5" />
                    Connect Gmail
                </button>

                {!status && (
                    <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-400 dark:text-zinc-500 animate-pulse">
                        <Clock className="h-3 w-3" />
                        <span>Connecting...</span>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {isSyncing ? (
                        <RefreshCw className="h-3 w-3 animate-spin text-zinc-600 dark:text-zinc-400" />
                    ) : (
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    )}
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {isSyncing ? 'Syncing' : 'Connected'}
                    </span>
                </div>

                <button
                    onClick={onSync}
                    disabled={isSyncing}
                    className={cn(
                        "h-7 w-7 rounded-lg",
                        "flex items-center justify-center",
                        "text-zinc-500 dark:text-zinc-400",
                        "hover:bg-zinc-100 dark:hover:bg-zinc-800",
                        "disabled:opacity-50 disabled:cursor-not-allowed",
                        "transition-colors duration-200"
                    )}
                    title="Sync now"
                >
                    <RefreshCw className={cn("h-3.5 w-3.5", isSyncing && "animate-spin")} />
                </button>
            </div>

            <p className="text-[10px] text-zinc-400 dark:text-zinc-500">
                {isSyncing 
                    ? `${status?.total_processed || 0} processed`
                    : stats?.last_sync 
                        ? `Last sync: ${new Date(stats.last_sync * 1000).toLocaleTimeString()}`
                        : 'No sync yet'
                }
            </p>

            {isSyncing && (
                <div className="space-y-1">
                    <div className="h-1 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-zinc-900 dark:bg-zinc-100 animate-pulse w-[60%]" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default SyncStatus;
