'use client';

import React, { useState } from 'react';
import { Enrollment, Turma } from '@/lib/types';
import { getStoredEnrollments, saveEnrollments, getStoredTurmas } from '@/lib/mockData';
import { X, Search, RotateCcw, CheckCircle2, Clock, AlertCircle, History, User } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export default function StudentHistoryModal({ onClose }: Props) {
  const [query, setQuery] = useState('');
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => getStoredEnrollments());
  const turmas = getStoredTurmas();

  const filtered = enrollments.filter((enr) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return enr.studentName.toLowerCase().includes(q) || enr.studentPhone.includes(q);
  });

  const handleResetStudent = (enrollmentId: string) => {
    if (!confirm('Deseja realmente resetar todas as aulas concluídas e o status deste inscrito?')) return;

    const updated = enrollments.map((enr) => {
      if (enr.id === enrollmentId) {
        return {
          ...enr,
          status: 'RESETADO' as const,
          completedLessons: [],
          attendances: [],
        };
      }
      return enr;
    });

    setEnrollments(updated);
    saveEnrollments(updated);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-blue-100 animate-in fade-in duration-200">
        
        {/* Header */}
        <div className="bg-ibzs-navy p-6 text-white relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <History className="w-5 h-5 text-amber-300" />
            <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">Histórico de Alunos</span>
          </div>
          <h2 className="text-xl font-bold">Consulta de Fundamentos & Resets</h2>
          <p className="text-xs text-blue-200/90 mt-1">
            Verifique se o aluno já realizou o curso de Fundamentos anteriormente, quais aulas estão pendentes e faça reset de inscritos.
          </p>
        </div>

        {/* Search Input */}
        <div className="p-4 bg-blue-50/70 border-b border-blue-100 flex-shrink-0">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por Nome ou Celular/WhatsApp..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-base bg-white"
            />
          </div>
        </div>

        {/* Student List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <User className="w-10 h-10 mx-auto text-gray-400 mb-2" />
              <p className="font-semibold">Nenhum histórico encontrado para esta busca.</p>
            </div>
          ) : (
            filtered.map((enr) => {
              const turma = turmas.find((t) => t.id === enr.turmaId);
              const isFundamentos = turma?.modality === 'FUNDAMENTOS';
              const total = turma?.totalLessons || 4;
              const pendingCount = total - enr.completedLessons.length;
              
              // Pending lessons numbers
              const pendingLessons: number[] = [];
              for (let i = 1; i <= total; i++) {
                if (!enr.completedLessons.includes(i)) pendingLessons.push(i);
              }

              return (
                <div
                  key={enr.id}
                  className="p-5 rounded-2xl border border-gray-200 bg-white shadow-sm hover:border-blue-300 transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-ibzs-navy text-lg">{enr.studentName}</h4>
                        {isFundamentos && (
                          <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded-full border border-blue-200">
                            Fundamentos da Fé
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        WhatsApp: <strong>{enr.studentPhone}</strong> • Inscrição: {new Date(enr.enrolledAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>

                    {/* Status Badge */}
                    <div>
                      {enr.status === 'CONCLUIDO' ? (
                        <span className="inline-flex items-center gap-1 text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Concluído
                        </span>
                      ) : enr.status === 'EXPIRADO_1_ANO' ? (
                        <span className="inline-flex items-center gap-1 text-xs bg-red-100 text-red-800 font-bold px-3 py-1 rounded-full">
                          <AlertCircle className="w-3.5 h-3.5" /> Zerado (&gt;1 ano sem concluir)
                        </span>
                      ) : enr.status === 'RESETADO' ? (
                        <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-800 font-bold px-3 py-1 rounded-full">
                          <RotateCcw className="w-3.5 h-3.5" /> Inscrito Resetado
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" /> Em Andamento
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Lesson Progress Breakdown */}
                  <div className="bg-gray-50 p-3 rounded-xl space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                      <span>Aulas Concluídas: {enr.completedLessons.length} de {total}</span>
                      <span className="text-ibzs-accent">
                        {pendingCount === 0 ? 'Nenhuma pendente' : `${pendingCount} aula(s) pendente(s)`}
                      </span>
                    </div>

                    {/* Progress Dots */}
                    <div className="flex gap-2">
                      {Array.from({ length: total }).map((_, idx) => {
                        const lessonNum = idx + 1;
                        const done = enr.completedLessons.includes(lessonNum);
                        return (
                          <div
                            key={lessonNum}
                            className={`flex-1 py-1.5 rounded-lg text-center font-bold text-xs ${
                              done
                                ? 'bg-emerald-600 text-white'
                                : 'bg-gray-200 text-gray-600 border border-gray-300'
                            }`}
                          >
                            Aula {lessonNum} {done ? '✓' : ''}
                          </div>
                        );
                      })}
                    </div>

                    {pendingLessons.length > 0 && enr.status !== 'CONCLUIDO' && (
                      <p className="text-xs text-amber-700 font-medium pt-1">
                        ⚠️ Aulas Pendentes para Batismo: <strong>Aula {pendingLessons.join(', Aula ')}</strong>
                      </p>
                    )}
                  </div>

                  {/* Reset Action */}
                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => handleResetStudent(enr.id)}
                      className="px-3.5 py-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Resetar Inscrito
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-ibzs-navy hover:bg-blue-900 text-white font-bold text-sm"
          >
            Fechar Consulta
          </button>
        </div>
      </div>
    </div>
  );
}
