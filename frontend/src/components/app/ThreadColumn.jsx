import React from 'react';
import { Mail, Paperclip } from 'lucide-react';

const ThreadColumn = ({ threadLoading, threadContent, onCloseThread }) => {
    return (
        <div className="w-80 hidden lg:block border-l border-zinc-200 dark:border-zinc-700 pl-6">
            {threadLoading ? (
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 p-6">
                    <div className="flex items-center justify-center py-8">
                        <div className="w-6 h-6 border border-zinc-200 dark:border-zinc-700 border-t-zinc-500 rounded-full animate-spin mr-3" />
                        <span className="text-sm text-zinc-500 dark:text-zinc-400">Loading thread...</span>
                    </div>
                </div>
            ) : threadContent ? (
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                            Thread Details
                        </h3>
                        <button
                            onClick={onCloseThread}
                            className="text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="space-y-4 max-h-[600px] overflow-y-auto">
                        {threadContent.emails.map((email) => (
                            <div key={email.id} className="border-b border-zinc-100 dark:border-zinc-800 last:border-b-0 pb-4 last:pb-0">
                                <div className="flex items-start gap-3 mb-3">
                                    <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                                        <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                                                {email.subject || '(no subject)'}
                                            </h4>
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                                {new Date(email.timestamp * 1000).toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">
                                            From: {email.sender}
                                        </div>
                                        {email.recipients && (
                                            <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                                                To: {Array.isArray(email.recipients) ? email.recipients.join(', ') : email.recipients}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div
                                    className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{ __html: email.body_clean || '' }}
                                />
                                {email.attachment_names && email.attachment_names.length > 0 && (
                                    <div className="mt-3 flex items-center gap-2">
                                        <Paperclip className="h-3 w-3 text-zinc-400" />
                                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                            {email.attachment_names.length} attachment(s)
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 p-6">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                        Email Details
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Select an email from the search results and click "View thread" to see the full conversation here.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ThreadColumn;
