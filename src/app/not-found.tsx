// app/not-found.tsx
import Link from "next/link";
import { FileQuestion, Home, Search } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-6 px-4 py-12">
            <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-950 sm:p-8">
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 dark:bg-amber-950/40 sm:h-16 sm:w-16">
                    <FileQuestion className="h-7 w-7 text-amber-500 dark:text-amber-400 sm:h-8 sm:w-8" />
                </div>

                {/* Big 404 */}
                <p className="text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-6xl">
                    404
                </p>

                {/* Copy */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 sm:text-xl">
                        Page not found
                    </h1>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
                        The page you&apos;re looking for doesn&apos;t exist or may have been
                        moved. Let&apos;s get you back to the movies.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-950"
                    >
                        <Home className="h-4 w-4" />
                        Go home
                    </Link>

                    <Link
                        href="/movies"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-transparent px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-950"
                    >
                        <Search className="h-4 w-4" />
                        Browse movies
                    </Link>
                </div>
            </div>
        </div>
    );
}