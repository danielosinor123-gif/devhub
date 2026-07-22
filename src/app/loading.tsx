export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 animate-pulse" />
        <div className="h-4 w-48 rounded-full bg-surface-800 animate-pulse" />
        <div className="h-3 w-64 rounded-full bg-surface-800/50 animate-pulse" />
      </div>
    </div>
  );
}
