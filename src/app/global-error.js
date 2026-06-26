"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("[LibrAspire] Critical application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-full flex-col items-center justify-center bg-white px-6 py-24 text-center dark:bg-black">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          Critical Error
        </h2>
        <p className="mt-2 max-w-md text-base text-zinc-600 dark:text-zinc-400">
          {error?.message ||
            "A critical error occurred. Please reload the page."}
        </p>
        <button
          onClick={() => reset()}
          className="mt-6 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Reload
        </button>
      </body>
    </html>
  );
}
