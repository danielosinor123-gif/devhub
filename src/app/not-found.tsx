import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 text-center">
      <div className="text-8xl mb-6 opacity-30">404</div>
      <h1 className="text-3xl font-bold text-white mb-3">Page Not Found</h1>
      <p className="text-surface-400 mb-8 max-w-md mx-auto">
        This page doesn&apos;t exist. The project may have been removed or the link is broken.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all"
      >
        ← Back to Feed
      </Link>
    </div>
  );
}
