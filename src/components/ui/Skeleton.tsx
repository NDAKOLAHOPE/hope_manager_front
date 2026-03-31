export default function Skeleton({
  className = ''
}: {
  className?: string;
}) {
  return (
    <div
      className={`animate-pulse rounded-md bg-zinc-200/80 dark:bg-zinc-800/60 ${className}`}
    />
  );
}

