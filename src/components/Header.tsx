import Link from 'next/link';
import { Search, Bell, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-3xl font-serif font-bold tracking-tight text-gray-900">
            Medium
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 text-gray-500">
            <button className="hover:text-gray-900 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:text-gray-900 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
          <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
            Get started
          </button>
          <button className="text-gray-500 hover:text-gray-900">
             <User className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
