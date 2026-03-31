import React from 'react';

export default function Input(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  return (
    <input
      {...props}
      className={`w-full rounded-md bg-white/70 px-3 py-2 text-sm ring-1 ring-zinc-200/80 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-zinc-900/40 dark:ring-zinc-800/70 ${
        props.className ?? ''
      }`}
    />
  );
}

