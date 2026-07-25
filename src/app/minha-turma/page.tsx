'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { Enrollment, Turma } from '@/lib/types';
import { getStoredEnrollments, getStoredTurmas } from '@/lib/mockData';
import { MessageCircle, CheckCircle2, BookOpen, Search, User, Clock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function MinhaTurmaPage() {
  const [phoneSearch, setPhoneSearch] = useState('');
  const [allEnrollments, setAllEnrollments] = useState<Enrollment[]>([]);
  const [allTurmas, setAllTurmas] = useState<Turma[]>([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    setAllEnrollments(getStoredEnrollments());
    setAllTurmas(getStoredTurmas());
  }, []);

  const cleanPhone = phoneSearch.replace(/\D/g, '');

  const myEnrollments = allEnrollments.filter((e) => {
    if (!searched && !phoneSearch) return true;
    const ePhone = e.studentPhone.replace(/\D/g, '');
    return ePhone.includes(cleanPhone) || e.studentName.toLowerCase().includes(phoneSearch.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-ibzs-bg text-gray-900 pb-12">
      <Navigation />

      <main className="max-w-md mx-auto px-4 pt-4 space-y-4">
        
        {/* Search Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 space-y-2">
          <label className="block text-xs font-bold text-gray-700">
            Buscar Inscrição (WhatsApp ou Nome):
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ex: 81 99988-7766 ou Maria"
              value={phoneSearch}
              onChange={(e) => {
                setPhoneSearch(e.target.value);
                setSearched(true);
              }}
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-sm"
            />
            {phoneSearch && (
              <button
                onClick={() => {
                  setPhoneSearch('');
                  setSearched(false);
                }}
                className="px-3 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold text-xs"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Enrollments */}
        <div className="space-y-4">
          {myEnrollments.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center space-y-3 border border-gray-200">
              <User className="w-10 h-10 text-gray-400 mx-auto" />
              <h3 className="text-base font-bold text-gray-800">Nenhuma inscrição encontrada</h3>
              <Link
                href="/"
                className="inline-block px-5 py-2.5 bg-ibzs-accent text-white font-bold rounded-xl text-sm shadow"
              >
                Ver Turmas Abertas
              </Link>
            </div>
          ) : (
            myEnrollments.map((enr) => {
              const turma = allTurmas.find((t) => t.id === enr.turmaId);
              if (!turma) return null;

              const totalLessons = turma.totalLessons;
              const completedCount = enr.completedLessons.length;
              const percent = Math.round((completedCount / totalLessons) * 100);
              const isExpired = enr.status === 'EXPIRADO_1_ANO';

              return (
                <div
                  key={enr.id}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100 space-y-4"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded bg-blue-100 text-ibzs-accent">
                      {turma.modality === 'FUNDAMENTOS' ? 'Fundamentos' : 'Toda Escritura'}
                    </span>
                    <h3 className="text-lg font-bold text-ibzs-navy mt-1">{turma.themeTitle}</h3>
                    <p className="text-xs text-gray-500 font-medium">Aluno: {enr.studentName}</p>
                  </div>

                  <a
                    href={turma.whatsappGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-ibzs-whatsapp hover:bg-ibzs-whatsappHover text-white font-bold rounded-xl shadow flex items-center justify-center gap-2 text-sm transition touch-active"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Grupo do WhatsApp</span>
                  </a>

                  {/* Progress Bar */}
                  <div className="space-y-2 bg-blue-50/70 p-3 rounded-xl border border-blue-100">
                    <div className="flex items-center justify-between text-xs font-bold text-ibzs-navy">
                      <span>Progresso</span>
                      <span>{completedCount}/{totalLessons} Aulas ({percent}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>

                  {/* Lessons */}
                  <div className="space-y-2">
                    {turma.lessons.map((lesson) => {
                      const isDone = enr.completedLessons.includes(lesson.lessonNumber);
                      return (
                        <div
                          key={lesson.id}
                          className={`p-2.5 rounded-xl border flex items-center justify-between text-xs font-semibold ${
                            isDone ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-gray-50 border-gray-200 text-gray-700'
                          }`}
                        >
                          <span>Aula {lesson.lessonNumber}: {lesson.title}</span>
                          {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <span className="text-[10px] text-gray-400">Pendente</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
