'use client';

import React, { useState } from 'react';
import { Turma, Enrollment } from '@/lib/types';
import { getStoredEnrollments, saveEnrollments } from '@/lib/mockData';
import { X, Check, UserCheck, UserX, Calendar, Clock, AlertTriangle } from 'lucide-react';

interface Props {
  turma: Turma | null;
  onClose: () => void;
}

export default function TeacherAttendanceModal({ turma, onClose }: Props) {
  const [selectedLesson, setSelectedLesson] = useState<number>(1);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => {
    if (!turma) return [];
    return getStoredEnrollments().filter((e) => e.turmaId === turma.id);
  });
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!turma) return null;

  const currentLessonData = turma.lessons.find((l) => l.lessonNumber === selectedLesson);

  const toggleStudentPresence = (enrollmentId: string) => {
    setEnrollments((prev) =>
      prev.map((enr) => {
        if (enr.id !== enrollmentId) return enr;

        const alreadyCompleted = enr.completedLessons.includes(selectedLesson);
        let updatedCompleted: number[];

        if (alreadyCompleted) {
          updatedCompleted = enr.completedLessons.filter((l) => l !== selectedLesson);
        } else {
          updatedCompleted = [...enr.completedLessons, selectedLesson];
        }

        const isFullyCompleted = updatedCompleted.length >= turma.totalLessons;

        return {
          ...enr,
          completedLessons: updatedCompleted,
          status: isFullyCompleted ? 'CONCLUIDO' : 'ATIVO',
          attendances: [
            ...enr.attendances.filter((a) => a.lessonNumber !== selectedLesson),
            {
              lessonNumber: selectedLesson,
              present: !alreadyCompleted,
              markedAt: new Date().toISOString(),
            },
          ],
        };
      })
    );
  };

  const handleSaveAttendance = () => {
    const allEnrollments = getStoredEnrollments();
    const otherEnrollments = allEnrollments.filter((e) => e.turmaId !== turma.id);
    saveEnrollments([...enrollments, ...otherEnrollments]);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-blue-100 animate-in fade-in duration-150">
        
        {/* Header */}
        <div className="bg-ibzs-navy p-5 text-white relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
              Controle de Presença
            </span>
            <span className="text-xs text-blue-200">{turma.modality === 'FUNDAMENTOS' ? 'Fundamentos (4 Aulas)' : 'Toda Escritura'}</span>
          </div>
          <h2 className="text-xl font-bold mt-1">{turma.themeTitle}</h2>
        </div>

        {/* Lesson Selector Header */}
        <div className="bg-blue-50/70 p-4 border-b border-blue-100 flex-shrink-0">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
            Selecione a Aula do Dia:
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {turma.lessons.map((lesson) => {
              const isSelected = selectedLesson === lesson.lessonNumber;
              return (
                <button
                  key={lesson.lessonNumber}
                  onClick={() => setSelectedLesson(lesson.lessonNumber)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'bg-ibzs-accent text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-blue-100 border border-blue-200/60'
                  }`}
                >
                  <span>Aula {lesson.lessonNumber}</span>
                </button>
              );
            })}
          </div>
          {currentLessonData && (
            <p className="text-sm font-semibold text-ibzs-navy mt-2 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-ibzs-accent" />
              {currentLessonData.title} ({currentLessonData.date})
            </p>
          )}
        </div>

        {/* Student List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
          {savedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-600" />
              Presenças salvas com sucesso!
            </div>
          )}

          {enrollments.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <AlertTriangle className="w-10 h-10 mx-auto text-amber-400 mb-2" />
              <p className="font-semibold">Nenhum aluno inscrito nesta turma ainda.</p>
            </div>
          ) : (
            enrollments.map((enr) => {
              const isPresent = enr.completedLessons.includes(selectedLesson);
              const isExpired = enr.status === 'EXPIRADO_1_ANO';

              return (
                <div
                  key={enr.id}
                  onClick={() => !isExpired && toggleStudentPresence(enr.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isExpired
                      ? 'bg-gray-100 border-gray-300 opacity-60 cursor-not-allowed'
                      : isPresent
                      ? 'bg-emerald-50/80 border-emerald-300 shadow-sm'
                      : 'bg-white border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900 text-base">{enr.studentName}</h4>
                      {isExpired && (
                        <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">
                          Expirado (&gt;1 ano)
                        </span>
                      )}
                      {enr.status === 'CONCLUIDO' && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">
                          Curso Concluído 🎓
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 flex items-center gap-3">
                      <span>WhatsApp: {enr.studentPhone}</span>
                      <span>•</span>
                      <span>
                        Progresso: <strong>{enr.completedLessons.length}</strong> de {turma.totalLessons} aulas
                      </span>
                    </p>
                  </div>

                  {/* Presence Toggle Button */}
                  {!isExpired && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStudentPresence(enr.id);
                      }}
                      className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${
                        isPresent
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {isPresent ? (
                        <>
                          <UserCheck className="w-5 h-5" />
                          <span>Presente</span>
                        </>
                      ) : (
                        <>
                          <UserX className="w-5 h-5" />
                          <span>Ausente</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between flex-shrink-0">
          <p className="text-xs text-gray-500">
            Total de Inscritos: <strong>{enrollments.length}</strong>
          </p>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-gray-600 hover:bg-gray-200 font-semibold text-sm"
            >
              Fechar
            </button>
            <button
              onClick={handleSaveAttendance}
              className="px-5 py-2.5 rounded-xl bg-ibzs-accent hover:bg-blue-700 text-white font-bold text-sm shadow-md transition"
            >
              Salvar Chamada
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
