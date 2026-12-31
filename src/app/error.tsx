// app/error.tsx
"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log to an error reporting service here (Sentry, etc.)
        console.error("Route error:", error);
    }, [error]);

    return (
        <div className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-6 px-4 py-12">
            <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-950 sm:p-8">
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 dark:bg-red-950/50 sm:h-16 sm:w-16">
                    <AlertTriangle className="h-7 w-7 text-red-500 dark:text-red-400 sm:h-8 sm:w-8" />
                </div>

                {/* Copy */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 sm:text-xl">
                        Something went wrong
                    </h1>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
                        We couldn&apos;t load this page. It might be a temporary issue — try
                        again, or head back home.
                    </p>
                </div>

                {/* Error detail (dev-friendly, collapsed on small screens) */}
                {error?.message && (
                    <details className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-left dark:border-neutral-800 dark:bg-neutral-900">
                        <summary className="cursor-pointer text-xs font-medium text-neutral-500 dark:text-neutral-400">
                            Error details
                        </summary>
                        <p className="mt-2 wrap-break-word text-xs text-neutral-600 dark:text-neutral-400">
                            {error.message}
                            {error.digest && (
                                <span className="mt-1 block text-neutral-400 dark:text-neutral-500">
                                    Digest: {error.digest}
                                </span>
                            )}
                        </p>
                    </details>
                )}

                {/* Actions */}
                <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                    <button
                        onClick={reset}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-950"
                    >
                        <RefreshCw className="h-4 w-4" />
                        Try again
                    </button>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-transparent px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-950"
                    >
                        <Home className="h-4 w-4" />
                        Go home
                    </Link>
                </div>
            </div>
        </div>
    );
}