'use client';
import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/streams', label: 'Streams' },
  { href: '/admin', label: 'Admin' },
  { href: '/settings', label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-64 border-r border-gray-200 dark:border-gray-800">
      <div className="p-4">
        <nav className="space-y-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
