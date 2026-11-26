import React from 'react';

export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 animate-pulse space-y-4"
        >
          <div className="h-44 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
          <div className="h-5 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4" />
          <div className="space-y-2">
            <div className="h-3.5 bg-neutral-200 dark:bg-neutral-800 rounded w-full" />
            <div className="h-3.5 bg-neutral-200 dark:bg-neutral-800 rounded w-5/6" />
          </div>
          <div className="flex gap-2 pt-2">
            <div className="h-6 w-16 bg-neutral-200 dark:bg-neutral-800 rounded-md" />
            <div className="h-6 w-16 bg-neutral-200 dark:bg-neutral-800 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="w-full border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-neutral-900 p-4 animate-pulse space-y-3">
      <div className="h-10 bg-neutral-200 dark:bg-neutral-800 rounded-lg w-full" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-12 bg-neutral-100 dark:bg-neutral-800/50 rounded-lg w-full flex items-center px-4 gap-4">
          <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-700 shrink-0" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/4" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/3" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/6 ml-auto" />
        </div>
      ))}
    </div>
  );
};
