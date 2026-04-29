import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Search, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import React, { useState } from 'react';
import { AdPlaceholder } from './AdPlaceholder';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* Top Banner Ad */}
      <div className="bg-neutral-50 py-4 px-4 border-b border-neutral-100">
        <AdPlaceholder size="leaderboard" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="text-2xl font-black tracking-tighter text-neutral-900">
            NEXUS<span className="text-blue-600">BLOG</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={({ isActive }) => `text-sm font-bold uppercase tracking-wide transition-colors ${isActive ? 'text-blue-600' : 'text-neutral-500 hover:text-neutral-900'}`}>
              Home
            </NavLink>
            <NavLink to="/blog" className={({ isActive }) => `text-sm font-bold uppercase tracking-wide transition-colors ${isActive ? 'text-blue-600' : 'text-neutral-500 hover:text-neutral-900'}`}>
              Blog
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `text-sm font-bold uppercase tracking-wide transition-colors ${isActive ? 'text-blue-600' : 'text-neutral-500 hover:text-neutral-900'}`}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `text-sm font-bold uppercase tracking-wide transition-colors ${isActive ? 'text-blue-600' : 'text-neutral-500 hover:text-neutral-900'}`}>
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 text-neutral-500 hover:text-neutral-900 transition-colors">
              <Search size={20} />
            </button>
            <button 
              className="md:hidden p-2 text-neutral-500 hover:text-neutral-900 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-neutral-100 py-6 px-4 animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col gap-4">
              <Link to="/" className="text-lg font-bold" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/blog" className="text-lg font-bold" onClick={() => setIsMenuOpen(false)}>Blog</Link>
              <Link to="/about" className="text-lg font-bold" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/contact" className="text-lg font-bold" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-neutral-50 border-t border-neutral-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="text-2xl font-black tracking-tighter text-neutral-900 mb-6 block">
                NEXUS<span className="text-blue-600">BLOG</span>
              </Link>
              <p className="text-neutral-500 max-w-sm mb-6 leading-relaxed">
                NexusBlog is your premier source for insights on web development, lifestyle hacks, travel secrets, and productivity patterns.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white rounded-full border border-neutral-200 text-neutral-600 hover:text-blue-600 hover:border-blue-200 transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="p-2 bg-white rounded-full border border-neutral-200 text-neutral-600 hover:text-blue-600 hover:border-blue-200 transition-all">
                  <Github size={18} />
                </a>
                <a href="#" className="p-2 bg-white rounded-full border border-neutral-200 text-neutral-600 hover:text-blue-600 hover:border-blue-200 transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="p-2 bg-white rounded-full border border-neutral-200 text-neutral-600 hover:text-blue-600 hover:border-blue-200 transition-all">
                  <Mail size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-wider text-xs text-neutral-900 mb-6">Links</h4>
              <ul className="space-y-4">
                <li><Link to="/" className="text-neutral-500 hover:text-neutral-900 transition-colors">Home</Link></li>
                <li><Link to="/blog" className="text-neutral-500 hover:text-neutral-900 transition-colors">Latest Posts</Link></li>
                <li><Link to="/about" className="text-neutral-500 hover:text-neutral-900 transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="text-neutral-500 hover:text-neutral-900 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-wider text-xs text-neutral-900 mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><Link to="/privacy-policy" className="text-neutral-500 hover:text-neutral-900 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-neutral-500 hover:text-neutral-900 transition-colors">Terms & Conditions</Link></li>
                <li><Link to="/cookies" className="text-neutral-500 hover:text-neutral-900 transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-400 text-sm">
              © {new Date().getFullYear()} NexusBlog. All rights reserved.
            </p>
            <div className="w-full md:w-auto">
              <AdPlaceholder size="footer" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
