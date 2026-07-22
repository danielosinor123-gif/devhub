import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ProjectProvider } from '@/lib/ProjectContext';
import { AuthProvider } from '@/lib/AuthContext';

export const metadata: Metadata = {
  title: 'DevHub — Where Software Projects Become Content',
  description: 'Discover incredible software projects. DevHub is the Instagram of software creation where products—not people—are the content.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <AuthProvider>
          <ProjectProvider>
            <Navbar />
            <main className="min-h-screen pt-16">
              {children}
            </main>
            <Footer />
          </ProjectProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
