'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import StudentRegistrationModal from '@/components/StudentRegistrationModal';
import { Turma, Enrollment } from '@/lib/types';
import { getStoredTurmas, getStoredEnrollments } from '@/lib/mockData';
import {
  Clock,
  MessageCircle,
  CheckCircle2,
  ChevronRight,
  Sun,
  Moon,
} from 'lucide-react';

export default function StudentPortal() {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [selectedTurmaForModal, setSelectedTurmaForModal] = useState<Turma | null>(null);

  useEffect(() => {
    setTurmas(getStoredTurmas());
    setEnrollments(getStoredEnrollments());
  }, []);

  const refreshData = () => {
    setTurmas(getStoredTurmas());
    setEnrollments(getStoredEnrollments());
  };

  const fundamentosTurmas = turmas.filter((t) => t.modality === 'FUNDAMENTOS');
  const escrituraTurmas = turmas.filter((t) => t.modality === 'TODA_ESCRITURA');

  return (
    <div className="min-h-screen bg-ibzs-bg text-gray-900 pb-12">
      <Navigation />

      {/* Direct Content */}
      <main className="max-w-md mx-auto px-4 pt-4 space-y-6">
        
        {/* Fundamentos Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-ibzs-navy border-b border-gray-200 pb-2">
            <Sun className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <h2 className="text-lg font-black tracking-tight">Fundamentos da Fé (Batismo)</h2>
          </div>

          <div className="space-y-4">
            {fundamentosTurmas.map((turma) => {
              const userEnrollment = enrollments.find(
                (e) => e.turmaId === turma.id && e.status === 'ATIVO'
              );

              return (
                <div
                  key={turma.id}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100 space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded bg-blue-100 text-blue-800">
                        4 Aulas • Domingos 16:30
                      </span>
                      <span className="text-xs text-gray-500 font-semibold">{turma.teacherName}</span>
                    </div>

                    <h3 className="text-lg font-bold text-ibzs-navy mt-2">{turma.themeTitle}</h3>
                  </div>

                  {userEnrollment ? (
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Inscrito
                        </span>
                        <span>{userEnrollment.completedLessons.length}/4 Aulas</span>
                      </div>
                      <a
                        href={turma.whatsappGroupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 bg-ibzs-whatsapp hover:bg-ibzs-whatsappHover text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition shadow"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Grupo do WhatsApp</span>
                      </a>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectedTurmaForModal(turma)}
                      className="w-full py-3.5 bg-ibzs-accent hover:bg-blue-700 text-white font-bold text-base rounded-xl shadow transition flex items-center justify-center gap-2 touch-active"
                    >
                      <span>Inscrever-me</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Toda Escritura Section */}
        <section className="space-y-3 pt-2">
          <div className="flex items-center gap-2 text-ibzs-navy border-b border-gray-200 pb-2">
            <Moon className="w-5 h-5 text-ibzs-navy flex-shrink-0" />
            <h2 className="text-lg font-black tracking-tight">Toda Escritura</h2>
          </div>

          <div className="space-y-4">
            {escrituraTurmas.map((turma) => {
              const userEnrollment = enrollments.find(
                (e) => e.turmaId === turma.id && e.status === 'ATIVO'
              );

              return (
                <div
                  key={turma.id}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100 space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded bg-amber-100 text-amber-800">
                        {turma.totalLessons} Aulas • Quartas 19:30
                      </span>
                      <span className="text-xs text-gray-500 font-semibold">{turma.teacherName}</span>
                    </div>

                    <h3 className="text-lg font-bold text-ibzs-navy mt-2">{turma.themeTitle}</h3>
                  </div>

                  {userEnrollment ? (
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Inscrito
                        </span>
                        <span>{userEnrollment.completedLessons.length}/{turma.totalLessons} Aulas</span>
                      </div>
                      <a
                        href={turma.whatsappGroupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 bg-ibzs-whatsapp hover:bg-ibzs-whatsappHover text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition shadow"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Grupo do WhatsApp</span>
                      </a>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectedTurmaForModal(turma)}
                      className="w-full py-3.5 bg-ibzs-navy hover:bg-blue-900 text-white font-bold text-base rounded-xl shadow transition flex items-center justify-center gap-2 touch-active"
                    >
                      <span>Inscrever-me</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* Registration Modal */}
      {selectedTurmaForModal && (
        <StudentRegistrationModal
          turma={selectedTurmaForModal}
          onClose={() => setSelectedTurmaForModal(null)}
          onSuccess={() => {
            refreshData();
          }}
        />
      )}
    </div>
  );
}
