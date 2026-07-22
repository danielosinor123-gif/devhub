'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const router = useRouter();
  const { user, refresh } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-surface-400">Sign in to edit your profile.</p>
      </div>
    );
  }

  const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => setAvatarPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');

    let avatarUrl = avatarPreview;
    if (avatarFile && avatarPreview.startsWith('data:')) {
      avatarUrl = avatarPreview;
    } else if (avatar && !avatar.startsWith('data:') && !avatar.startsWith('http')) {
      avatarUrl = user.avatar;
    }

    const res = await fetch('/api/auth/update', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, bio, avatar: avatarUrl }),
    });

    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || 'Failed to save');
    } else {
      setMessage('Profile updated!');
      await refresh();
    }
    setSaving(false);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

        <div className="space-y-6">
          <div className="rounded-2xl bg-glass border border-glass-border p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Profile Picture</h2>

            <div className="flex items-center gap-6">
              <div className="relative group">
                <div
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold overflow-hidden cursor-pointer"
                  onClick={() => fileRef.current?.click()}
                >
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="" className="w-full h-full object-cover" />
                  ) : (
                    user.name.charAt(0).toUpperCase()
                  )}
                </div>
                <div
                  className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                  onClick={() => fileRef.current?.click()}
                >
                  <span className="text-xs text-white font-medium">Change</span>
                </div>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarFile} />
              </div>

              <div className="flex-1">
                <label className="block text-sm text-surface-400 mb-1">Or use a URL</label>
                <input
                  type="text" value={avatar} onChange={e => { setAvatar(e.target.value); setAvatarPreview(e.target.value); setAvatarFile(null); }}
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full px-4 py-2 rounded-xl bg-surface-900 border border-glass-border text-white placeholder:text-surface-500 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-glass border border-glass-border p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white">Profile Info</h2>

            <div>
              <label className="block text-sm text-surface-400 mb-1">Name</label>
              <input
                type="text" value={name} onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder:text-surface-500 focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-surface-400 mb-1">Bio</label>
              <textarea
                rows={3} value={bio} onChange={e => setBio(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-glass-border text-white placeholder:text-surface-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>

            <div>
              <label className="block text-sm text-surface-400 mb-1">Email</label>
              <input
                type="email" value={user.email} disabled
                className="w-full px-4 py-2.5 rounded-xl bg-surface-900/50 border border-glass-border text-surface-500 cursor-not-allowed"
              />
              <p className="text-xs text-surface-500 mt-1">Email cannot be changed</p>
            </div>
          </div>

          {message && (
            <p className={`text-sm px-3 py-2 rounded-lg ${message === 'Profile updated!' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
              {message}
            </p>
          )}

          <button
            onClick={handleSave} disabled={saving}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all disabled:opacity-50 shadow-lg shadow-violet-500/20"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
