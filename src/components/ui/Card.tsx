import React from 'react';

export default function Card({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl bg-white/70 ring-1 ring-zinc-200/70 shadow-soft backdrop-blur dark:bg-zinc-900/40 dark:ring-zinc-800/70 ${className}`}
      {...props}
    />
  );
}

