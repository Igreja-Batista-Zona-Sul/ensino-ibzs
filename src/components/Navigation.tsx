'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Users, FileText, UserCheck } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Inscrições', icon: BookOpen },
    { href: '/minha-turma', label: 'Minhas Turmas', icon: Users },
    { href: '/materiais', label: 'Materiais', icon: FileText },
    { href: '/professor', label: 'Professor', icon: UserCheck, isProf: true },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-ibzs-navy px-3 py-2.5 shadow-md border-b border-white/10">
      <div className="max-w-md mx-auto flex items-center justify-between gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                isActive
                  ? 'bg-ibzs-accent text-white font-extrabold shadow'
                  : item.isProf
                  ? 'bg-amber-500/20 text-amber-200 hover:bg-amber-500/30'
                  : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[11px] leading-none font-bold">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
