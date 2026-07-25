import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ibzs-navy text-blue-200/80 py-8 border-t border-white/10 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center space-y-3">
        <div className="flex items-center justify-center gap-2 font-semibold text-white">
          <span>IBZS - Igreja Batista Zona Sul</span>
        </div>
        <p className="text-sm text-blue-300/80 max-w-md mx-auto">
          Rede de Ensino: Cursos de Batismo (Fundamentos da Fé) e Estudos Gerais (Toda Escritura).
        </p>
        <p className="text-xs text-blue-400/60 pt-2 flex items-center justify-center gap-1">
          Feito com <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 inline" /> para a glória de Deus
        </p>
      </div>
    </footer>
  );
}
