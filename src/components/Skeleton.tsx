export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-secondary ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-card/80 to-transparent" />
      <style>
        {`@keyframes shimmer { 100% { transform: translateX(100%); } }`}
      </style>
    </div>
  );
}