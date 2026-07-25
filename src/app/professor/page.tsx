'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import TeacherAttendanceModal from '@/components/TeacherAttendanceModal';
import TeacherCreateTurmaModal from '@/components/TeacherCreateTurmaModal';
import TeacherMaterialModal from '@/components/TeacherMaterialModal';
import StudentHistoryModal from '@/components/StudentHistoryModal';
import { Turma, Enrollment, Material } from '@/lib/types';
import { getStoredTurmas, getStoredEnrollments, getStoredMaterials } from '@/lib/mockData';
import {
  Plus,
  UserCheck,
  History,
  MessageCircle,
  FileText,
} from 'lucide-react';

export default function ProfessorPortal() {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [selectedTurmaForAttendance, setSelectedTurmaForAttendance] = useState<Turma | null>(null);
  const [showCreateTurmaModal, setShowCreateTurmaModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showMaterialModal, setShowMaterialModal] = useState(false);

  const refreshData = () => {
    setTurmas(getStoredTurmas());
    setEnrollments(getStoredEnrollments());
    setMaterials(getStoredMaterials());
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <div className="min-h-screen bg-ibzs-bg text-gray-900 pb-12">
      <Navigation />

      <main className="max-w-md mx-auto px-4 pt-4 space-y-4">
        {/* Actions Bar */}
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setShowCreateTurmaModal(true)}
            className="py-3 px-2 bg-ibzs-accent hover:bg-blue-700 text-white font-bold rounded-xl shadow text-xs flex flex-col items-center justify-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Turma</span>
          </button>

          <button
            onClick={() => setShowMaterialModal(true)}
            className="py-3 px-2 bg-ibzs-navy hover:bg-blue-900 text-white font-bold rounded-xl shadow text-xs flex flex-col items-center justify-center gap-1"
          >
            <FileText className="w-4 h-4 text-blue-300" />
            <span>Postar Material</span>
          </button>

          <button
            onClick={() => setShowHistoryModal(true)}
            className="py-3 px-2 bg-white text-ibzs-navy font-bold rounded-xl border border-blue-200 text-xs flex flex-col items-center justify-center gap-1"
          >
            <History className="w-4 h-4 text-amber-600" />
            <span>Históricos</span>
          </button>
        </div>

        {/* Turmas List */}
        <section className="space-y-4 pt-1">
          <h2 className="text-base font-extrabold text-ibzs-navy">Turmas Ativas ({turmas.length})</h2>

          <div className="space-y-3">
            {turmas.map((turma) => {
              const turmaEnrollments = enrollments.filter((e) => e.turmaId === turma.id);
              const activeCount = turmaEnrollments.filter((e) => e.status === 'ATIVO').length;

              return (
                <div
                  key={turma.id}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100 space-y-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-blue-100 text-ibzs-accent">
                        {turma.modality === 'FUNDAMENTOS' ? 'Fundamentos' : 'Toda Escritura'}
                      </span>
                      <span className="text-xs text-gray-500 font-bold">{activeCount} Inscritos</span>
                    </div>

                    <h3 className="text-base font-bold text-ibzs-navy mt-1">{turma.themeTitle}</h3>
                    <p className="text-xs text-gray-500">{turma.scheduleInfo}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => setSelectedTurmaForAttendance(turma)}
                      className="py-2.5 bg-ibzs-accent hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Fazer Chamada</span>
                    </button>

                    <a
                      href={turma.whatsappGroupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 border border-emerald-200"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Modals */}
      {selectedTurmaForAttendance && (
        <TeacherAttendanceModal
          turma={selectedTurmaForAttendance}
          onClose={() => {
            setSelectedTurmaForAttendance(null);
            refreshData();
          }}
        />
      )}

      {showCreateTurmaModal && (
        <TeacherCreateTurmaModal
          onClose={() => setShowCreateTurmaModal(false)}
          onTurmaCreated={() => refreshData()}
        />
      )}

      {showHistoryModal && (
        <StudentHistoryModal
          onClose={() => {
            setShowHistoryModal(false);
            refreshData();
          }}
        />
      )}

      {showMaterialModal && (
        <TeacherMaterialModal
          onClose={() => setShowMaterialModal(false)}
          onMaterialsUpdated={() => refreshData()}
        />
      )}
    </div>
  );
}
