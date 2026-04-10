import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

const navItems = [
  { label: 'Dashboard', href: '/' },
  { label: 'Production Lines', href: '/lines' },
  { label: 'Equipment', href: '/equipment' },
  { label: 'Inventory', href: '/inventory' },
  { label: 'Maintenance', href: '/maintenance' },
];

export const metadata: Metadata = {
  title: 'Industry Manufacturing Dashboard',
  description: 'A modern manufacturing and industrial frontend built with Next.js.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-branding">
            <div className="logo">MI</div>
            <div>
              <strong>Manufacturing Intelligence</strong>
              <p>Industrial control dashboard for factories.</p>
            </div>
          </div>
          <nav className="site-nav">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
