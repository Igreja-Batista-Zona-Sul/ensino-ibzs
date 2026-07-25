'use client';

import React, { useState } from 'react';
import { Turma, Modality, Lesson } from '@/lib/types';
import { getStoredTurmas, saveTurmas } from '@/lib/mockData';
import { X, Plus, BookOpen, MessageCircle, Calendar, UserCheck } from 'lucide-react';

interface Props {
  onClose: () => void;
  onTurmaCreated: (newTurma: Turma) => void;
}

export default function TeacherCreateTurmaModal({ onClose, onTurmaCreated }: Props) {
  const [modality, setModality] = useState<Modality>('FUNDAMENTOS');
  const [themeTitle, setThemeTitle] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [totalLessons, setTotalLessons] = useState<number>(4);
  const [scheduleInfo, setScheduleInfo] = useState('Domingos das 16:30 às 18:30');
  const [startDate, setStartDate] = useState('');
  const [error, setError] = useState('');

  const handleModalityChange = (newModality: Modality) => {
    setModality(newModality);
    if (newModality === 'FUNDAMENTOS') {
      setTotalLessons(4);
      setScheduleInfo('Domingos das 16:30 às 18:30');
      if (!themeTitle) setThemeTitle('Fundamentos da Fé (Curso de Batismo)');
    } else {
      setTotalLessons(7);
      setScheduleInfo('Quartas-feiras às 19:30');
      if (!themeTitle || themeTitle.includes('Fundamentos')) setThemeTitle('Toda Escritura: Tema do Semestre');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!themeTitle.trim()) {
      setError('Por favor, informe o título/tema da turma.');
      return;
    }
    if (!whatsappUrl.trim()) {
      setError('Por favor, informe o link do grupo do WhatsApp.');
      return;
    }

    const turmaId = 'turma-' + Date.now();

    // Auto generate empty lessons list
    const lessons: Lesson[] = [];
    for (let i = 1; i <= totalLessons; i++) {
      lessons.push({
        id: `l-${turmaId}-${i}`,
        turmaId: turmaId,
        lessonNumber: i,
        title: `Aula ${i}: ${modality === 'FUNDAMENTOS' ? 'Fundamentos' : 'Toda Escritura'} - Lição ${i}`,
        date: startDate ? new Date(startDate).toLocaleDateString('pt-BR') : `Semana ${i}`,
        materials: [],
      });
    }

    const newTurma: Turma = {
      id: turmaId,
      courseId: modality === 'FUNDAMENTOS' ? 'course-fundamentos' : 'course-escritura',
      courseName: modality === 'FUNDAMENTOS' ? 'Fundamentos da Fé (Batismo)' : 'Toda Escritura',
      modality: modality,
      themeTitle: themeTitle.trim(),
      scheduleInfo: scheduleInfo.trim(),
      whatsappGroupUrl: whatsappUrl.trim(),
      totalLessons: totalLessons,
      startDate: startDate || new Date().toISOString().split('T')[0],
      teacherName: teacherName.trim() || 'Equipe de Ensino IBZS',
      status: 'ABERTA',
      lessons: lessons,
    };

    const currentTurmas = getStoredTurmas();
    saveTurmas([newTurma, ...currentTurmas]);
    onTurmaCreated(newTurma);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-blue-100 animate-in fade-in duration-200">
        {/* Header */}
        <div className="bg-ibzs-navy p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <span className="text-xs uppercase tracking-wider font-bold text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full inline-block mb-2">
            Gestão de Ensino
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Criar Nova Turma</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Modality Selector */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Modalidade da Turma *</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleModalityChange('FUNDAMENTOS')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  modality === 'FUNDAMENTOS'
                    ? 'border-ibzs-accent bg-blue-50/80 text-ibzs-navy font-bold shadow-sm'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-blue-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-base font-extrabold">Fundamentos</span>
                  <span className="text-xs px-2 py-0.5 bg-blue-200 text-blue-800 rounded font-bold">Batismo</span>
                </div>
                <p className="text-xs text-gray-500">4 Aulas • Domingos 16:30 - 18:30</p>
              </button>

              <button
                type="button"
                onClick={() => handleModalityChange('TODA_ESCRITURA')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  modality === 'TODA_ESCRITURA'
                    ? 'border-ibzs-accent bg-blue-50/80 text-ibzs-navy font-bold shadow-sm'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-blue-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-base font-extrabold">Toda Escritura</span>
                  <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-800 rounded font-bold">Semestral</span>
                </div>
                <p className="text-xs text-gray-500">6 a 8 Aulas • Quartas 19:30</p>
              </button>
            </div>
          </div>

          {/* Theme Title */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-ibzs-accent" />
              Título / Tema da Turma *
            </label>
            <input
              type="text"
              placeholder={modality === 'FUNDAMENTOS' ? 'Ex: Turma de Batismo 2026.1' : 'Ex: Panorama do Novo Testamento'}
              value={themeTitle}
              onChange={(e) => setThemeTitle(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-base font-medium"
              required
            />
          </div>

          {/* Teacher Name */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-ibzs-accent" />
              Nome do Professor / Líder
            </label>
            <input
              type="text"
              placeholder="Ex: Pr. Lucas & Pra. Ana"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-base"
            />
          </div>

          {/* WhatsApp Link */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-ibzs-whatsapp" />
              Link do Grupo do WhatsApp *
            </label>
            <input
              type="url"
              placeholder="https://chat.whatsapp.com/..."
              value={whatsappUrl}
              onChange={(e) => setWhatsappUrl(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-base"
              required
            />
          </div>

          {/* Total Lessons & Schedule */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Nº Total de Aulas</label>
              <select
                value={totalLessons}
                onChange={(e) => setTotalLessons(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-base font-bold"
              >
                {modality === 'FUNDAMENTOS' ? (
                  <option value={4}>4 Aulas (Fixas para Batismo)</option>
                ) : (
                  <>
                    <option value={6}>6 Aulas</option>
                    <option value={7}>7 Aulas</option>
                    <option value={8}>8 Aulas</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-400" />
                Data de Início
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-base"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">Horário e Dia da Semana</label>
            <input
              type="text"
              value={scheduleInfo}
              onChange={(e) => setScheduleInfo(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-base"
            />
          </div>

          {/* Submit */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-4 bg-ibzs-accent hover:bg-blue-700 text-white font-bold text-lg rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>Criar Turma Agora</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
