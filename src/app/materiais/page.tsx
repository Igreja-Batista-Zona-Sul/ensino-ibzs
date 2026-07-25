'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { Material } from '@/lib/types';
import { getStoredMaterials } from '@/lib/mockData';
import { FileText, Download, Sun, Moon } from 'lucide-react';

export default function MateriaisPage() {
  const [filter, setFilter] = useState<'TODOS' | 'FUNDAMENTOS' | 'TODA_ESCRITURA'>('TODOS');
  const [materials, setMaterials] = useState<Material[]>([]);

  useEffect(() => {
    setMaterials(getStoredMaterials());
  }, []);

  const filteredMaterials = materials.filter((mat) => {
    if (filter === 'TODOS') return true;
    if (filter === 'FUNDAMENTOS') return mat.title.toLowerCase().includes('fundamentos');
    if (filter === 'TODA_ESCRITURA') return mat.title.toLowerCase().includes('toda escritura') || mat.title.toLowerCase().includes('escritura');
    return true;
  });

  return (
    <div className="min-h-screen bg-ibzs-bg text-gray-900 pb-12">
      <Navigation />

      <main className="max-w-md mx-auto px-4 pt-4 space-y-4">
        {/* Filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setFilter('TODOS')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
              filter === 'TODOS' ? 'bg-ibzs-navy text-white' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Todos ({materials.length})
          </button>
          <button
            onClick={() => setFilter('FUNDAMENTOS')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
              filter === 'FUNDAMENTOS' ? 'bg-ibzs-accent text-white' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            <Sun className="w-3.5 h-3.5" /> Fundamentos
          </button>
          <button
            onClick={() => setFilter('TODA_ESCRITURA')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
              filter === 'TODA_ESCRITURA' ? 'bg-ibzs-accent text-white' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            <Moon className="w-3.5 h-3.5" /> Toda Escritura
          </button>
        </div>

        {/* List */}
        <div className="space-y-3">
          {filteredMaterials.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center text-gray-500 border border-gray-200">
              <FileText className="w-8 h-8 mx-auto text-gray-400 mb-2" />
              <p className="font-bold text-sm">Nenhum material postado.</p>
            </div>
          ) : (
            filteredMaterials.map((mat) => (
              <div
                key={mat.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100 space-y-3"
              >
                <div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 bg-blue-100 text-ibzs-accent rounded">
                    {mat.type} {mat.lessonNumber ? `• Aula ${mat.lessonNumber}` : ''}
                  </span>
                  <h3 className="text-base font-bold text-ibzs-navy mt-1">{mat.title}</h3>
                  <p className="text-xs text-gray-600 mt-0.5">{mat.description}</p>
                </div>

                <a
                  href={mat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-ibzs-accent hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-xs transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Acessar Material</span>
                </a>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
