'use client';

import React, { useState } from 'react';
import { Turma, Student, Enrollment } from '@/lib/types';
import { getStoredEnrollments, saveEnrollments, setCurrentStudent } from '@/lib/mockData';
import { X, CheckCircle2, MessageCircle, User, Phone, Calendar, ArrowRight } from 'lucide-react';

interface Props {
  turma: Turma | null;
  onClose: () => void;
  onSuccess: (enrollment: Enrollment) => void;
}

export default function StudentRegistrationModal({ turma, onClose, onSuccess }: Props) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [error, setError] = useState('');
  const [createdEnrollment, setCreatedEnrollment] = useState<Enrollment | null>(null);

  if (!turma) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Por favor, informe seu nome completo.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 8) {
      setError('Por favor, digite um número de celular/WhatsApp válido.');
      return;
    }

    const currentEnrollments = getStoredEnrollments();

    // Check if already enrolled in this turma
    const existing = currentEnrollments.find(
      (e) => e.turmaId === turma.id && e.studentPhone.replace(/\D/g, '') === cleanPhone && e.status === 'ATIVO'
    );

    if (existing) {
      setCreatedEnrollment(existing);
      return;
    }

    const studentId = 'st-' + Date.now();
    const newStudent: Student = {
      id: studentId,
      fullName: fullName.trim(),
      phone: cleanPhone,
      birthDate,
      createdAt: new Date().toISOString(),
    };

    const newEnrollment: Enrollment = {
      id: 'enr-' + Date.now(),
      studentId: studentId,
      studentName: fullName.trim(),
      studentPhone: cleanPhone,
      turmaId: turma.id,
      enrolledAt: new Date().toISOString(),
      status: 'ATIVO',
      completedLessons: [],
      attendances: [],
    };

    saveEnrollments([newEnrollment, ...currentEnrollments]);
    setCurrentStudent(newStudent);
    setCreatedEnrollment(newEnrollment);
    onSuccess(newEnrollment);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-blue-100 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-ibzs-navy p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <span className="text-xs uppercase tracking-wider font-bold text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full inline-block mb-2">
            Inscrição Rápida
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">{turma.themeTitle}</h2>
          <p className="text-sm text-blue-200/90 mt-1">{turma.scheduleInfo}</p>
        </div>

        {/* Content */}
        <div className="p-6">
          {!createdEnrollment ? (
            <form onSubmit={handleRegister} className="space-y-5">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
                  <User className="w-4 h-4 text-ibzs-accent" />
                  Nome Completo do Aluno *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Maria da Silva"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full text-base sm:text-lg px-4 py-3.5 rounded-xl border border-gray-300 focus:border-ibzs-accent focus:ring-2 focus:ring-ibzs-accent/20 outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-ibzs-whatsapp" />
                  Celular / WhatsApp (DDD + Número) *
                </label>
                <input
                  type="tel"
                  placeholder="Ex: 81 99988-7766"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-base sm:text-lg px-4 py-3.5 rounded-xl border border-gray-300 focus:border-ibzs-accent focus:ring-2 focus:ring-ibzs-accent/20 outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  Data de Nascimento (Opcional)
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full text-base px-4 py-3 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-ibzs-accent hover:bg-blue-700 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 touch-active"
                >
                  <span>Confirmar Inscrição</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          ) : (
            /* Success View with Direct WhatsApp Link */
            <div className="text-center space-y-6 py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-gray-900">Inscrição Realizada!</h3>
                <p className="text-gray-600 mt-2 text-base">
                  Parabéns, <strong className="text-ibzs-navy">{createdEnrollment.studentName}</strong>! Sua vaga na turma está garantida.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-3">
                <p className="text-sm font-bold text-emerald-900 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                  Próximo Passo Importante:
                </p>
                <p className="text-sm text-emerald-800">
                  Clique no botão abaixo para entrar no grupo oficial do WhatsApp da turma e receber avisos e materiais.
                </p>
                <a
                  href={turma.whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 bg-ibzs-whatsapp hover:bg-ibzs-whatsappHover text-white font-bold text-base rounded-xl shadow flex items-center justify-center gap-2 transition"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  Entrar no Grupo do WhatsApp
                </a>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl text-base transition"
              >
                Concluído
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
