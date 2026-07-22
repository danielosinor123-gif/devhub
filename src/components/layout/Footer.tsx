import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-glass-border mt-24">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">D</div>
              <span className="text-base font-semibold text-white">DevHub</span>
            </div>
            <p className="text-sm text-surface-400">Where software projects become content.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Explore</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-surface-400 hover:text-white transition-colors">Feed</Link>
              <Link href="/discover" className="block text-sm text-surface-400 hover:text-white transition-colors">Discover</Link>
              <Link href="/search" className="block text-sm text-surface-400 hover:text-white transition-colors">Search</Link>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Community</h4>
            <div className="space-y-2">
              <Link href="/community/react" className="block text-sm text-surface-400 hover:text-white transition-colors">React</Link>
              <Link href="/community/python" className="block text-sm text-surface-400 hover:text-white transition-colors">Python</Link>
              <Link href="/community/ai" className="block text-sm text-surface-400 hover:text-white transition-colors">AI & ML</Link>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Resources</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-surface-400 hover:text-white transition-colors">Documentation</a>
              <a href="#" className="block text-sm text-surface-400 hover:text-white transition-colors">API</a>
              <a href="#" className="block text-sm text-surface-400 hover:text-white transition-colors">Blog</a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-glass-border text-center text-sm text-surface-500">
          &copy; {new Date().getFullYear()} DevHub. Built for builders.
        </div>
      </div>
    </footer>
  );
}
