'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/lib/AuthContext';

const navLinks = [
  { href: '/', label: 'Feed', icon: '🏠', title: 'Home Feed' },
  { href: '/discover', label: 'Discover', icon: '🧭', title: 'Discover Communities' },
  { href: '/search', label: 'Search', icon: '🔍', title: 'Search Projects' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-glass-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
            D
          </div>
          <span className="text-lg font-semibold text-white">DevHub</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
              <Link
                  key={link.href}
                  href={link.href}
                  title={link.title}
                  className="px-4 py-2 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
                >
                  {link.icon} {link.label}
                </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/upload"
            className="hidden md:flex px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20"
          >
            + Upload Project
          </Link>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm hover:scale-105 transition-transform overflow-hidden"
              >
                {user.avatar ? (
                  <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-12 w-56 z-50 rounded-2xl border border-glass-border bg-surface-900 shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-glass-border">
                        <p className="text-sm font-medium text-white">{user.name}</p>
                        <p className="text-xs text-surface-400 truncate">{user.email}</p>
                      </div>
                      <div className="p-1">
                        <Link href="/saved" onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
                        >
                          ❤️ Saved
                        </Link>
                        <Link href="/settings" onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
                        >
                          ⚙️ Settings
                        </Link>
                        <Link href="/upload" onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
                        >
                          📦 Upload Project
                        </Link>
                      </div>
                      <div className="border-t border-glass-border p-1">
                        <button
                          onClick={() => { logout(); setMenuOpen(false); }}
                          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
                        >
                          🚪 Sign Out
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20"
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-lg bg-glass border border-glass-border flex items-center justify-center text-surface-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={mobileOpen ? "M18 6L6 18M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-glass-border"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    title={link.title}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
                  >
                    {link.icon} {link.label}
                  </Link>
              ))}
              {user && (
                <>
                  <Link
                    href="/saved"
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
                  >
                    ❤️ Saved
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
                  >
                    ⚙️ Settings
                  </Link>
                </>
              )}
              <Link
                href="/upload"
                onClick={() => setMobileOpen(false)}
                className="block w-full mt-2 px-4 py-3 rounded-lg text-sm bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-center"
              >
                + Upload Project
              </Link>
              {user ? (
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block w-full mt-2 px-4 py-3 rounded-lg text-sm bg-red-500/20 text-red-400 font-medium text-center hover:bg-red-500/30 transition-all"
                >
                  🚪 Sign Out
                </button>
              ) : (
                <div className="flex gap-2 mt-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 px-4 py-3 rounded-lg text-sm text-surface-300 text-center border border-glass-border hover:bg-glass-hover transition-all"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 px-4 py-3 rounded-lg text-sm bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-center"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
