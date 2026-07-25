'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Users, FileText, UserCheck, Menu, X } from 'lucide-react';
import IBZSLogo from './IBZSLogo';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Inscrições', icon: BookOpen, tag: 'Aluno' },
    { href: '/minha-turma', label: 'Minha Turma', icon: Users, tag: 'Aluno' },
    { href: '/materiais', label: 'Materiais', icon: FileText, tag: 'Aluno' },
    { href: '/professor', label: 'Área do Professor', icon: UserCheck, tag: 'Professor' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-ibzs-navy text-white shadow-lg border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo & Name */}
          <Link href="/" className="group hover:opacity-95 transition-opacity">
            <IBZSLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              const isProf = link.tag === 'Professor';
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? 'bg-ibzs-accent text-white shadow-md'
                      : isProf
                      ? 'bg-amber-400/20 text-amber-200 border border-amber-400/30 hover:bg-amber-400/30'
                      : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir Menu"
            className="md:hidden p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-ibzs-navy/95 backdrop-blur-md border-t border-white/10 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            const isProf = link.tag === 'Professor';
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-base transition-colors ${
                  isActive
                    ? 'bg-ibzs-accent text-white shadow-md'
                    : isProf
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-500/30'
                    : 'bg-white/5 text-blue-100 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-blue-300" />
                  <span>{link.label}</span>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full ${isProf ? 'bg-amber-400/20 text-amber-300 font-bold' : 'bg-blue-400/20 text-blue-200'}`}>
                  {link.tag}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
