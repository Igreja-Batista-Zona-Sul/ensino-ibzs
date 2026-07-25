'use client';

import React, { useState } from 'react';
import { Material, Modality } from '@/lib/types';
import { getStoredMaterials, saveMaterials, getStoredTurmas } from '@/lib/mockData';
import { X, Plus, FileText, Trash2, ExternalLink, Link as LinkIcon, Check, Sun, Moon } from 'lucide-react';

interface Props {
  onClose: () => void;
  onMaterialsUpdated: () => void;
}

export default function TeacherMaterialModal({ onClose, onMaterialsUpdated }: Props) {
  const [materials, setMaterials] = useState<Material[]>(() => getStoredMaterials());
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'PDF' | 'SLIDES' | 'AUDIO' | 'LINK'>('PDF');
  const [url, setUrl] = useState('');
  const [courseFilter, setCourseFilter] = useState<'FUNDAMENTOS' | 'TODA_ESCRITURA'>('FUNDAMENTOS');
  const [lessonNumber, setLessonNumber] = useState<number>(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Informe o título do material.');
      return;
    }
    if (!url.trim()) {
      setError('Informe o link/URL do arquivo ou documento.');
      return;
    }

    const courseTag = courseFilter === 'FUNDAMENTOS' ? 'Fundamentos' : 'Toda Escritura';
    const formattedTitle = title.toLowerCase().includes(courseTag.toLowerCase())
      ? title.trim()
      : `${courseTag} - ${title.trim()}`;

    const newMat: Material = {
      id: 'mat-' + Date.now(),
      title: formattedTitle,
      description: description.trim() || `Material de apoio para ${courseTag}`,
      type: type,
      url: url.trim(),
      lessonNumber: lessonNumber,
    };

    const updated = [newMat, ...materials];
    setMaterials(updated);
    saveMaterials(updated);
    onMaterialsUpdated();

    // Reset form
    setTitle('');
    setDescription('');
    setUrl('');
    setError('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  const handleDeleteMaterial = (id: string) => {
    if (!confirm('Deseja realmente remover este material?')) return;
    const updated = materials.filter((m) => m.id !== id);
    setMaterials(updated);
    saveMaterials(updated);
    onMaterialsUpdated();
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
            <FileText className="w-5 h-5 text-amber-300" />
            <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">Gestão de Conteúdo</span>
          </div>
          <h2 className="text-xl font-bold">Publicar & Gerenciar Materiais</h2>
          <p className="text-xs text-blue-200/90 mt-1">
            Adicione apostilas, slides em PDF ou links de áudio/vídeo que ficarão disponíveis para os alunos.
          </p>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Add Material Form */}
          <form onSubmit={handleAddMaterial} className="p-5 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-4">
            <h3 className="text-base font-extrabold text-ibzs-navy flex items-center gap-2">
              <Plus className="w-5 h-5 text-ibzs-accent" />
              Adicionar Novo Material
            </h3>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                Material publicado com sucesso! Alunos já podem acessar.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Curso / Modalidade</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCourseFilter('FUNDAMENTOS')}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 ${
                      courseFilter === 'FUNDAMENTOS'
                        ? 'bg-ibzs-accent text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    Fundamentos
                  </button>
                  <button
                    type="button"
                    onClick={() => setCourseFilter('TODA_ESCRITURA')}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 ${
                      courseFilter === 'TODA_ESCRITURA'
                        ? 'bg-ibzs-navy text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    Toda Escritura
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Tipo de Arquivo & Lição</label>
                <div className="flex gap-2">
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold outline-none bg-white"
                  >
                    <option value="PDF">Documento PDF</option>
                    <option value="SLIDES">Slides</option>
                    <option value="AUDIO">Áudio / Oração</option>
                    <option value="LINK">Link Externo</option>
                  </select>

                  <select
                    value={lessonNumber}
                    onChange={(e) => setLessonNumber(Number(e.target.value))}
                    className="w-24 px-2 py-2 rounded-xl border border-gray-300 text-xs font-bold outline-none bg-white"
                  >
                    <option value={1}>Aula 1</option>
                    <option value={2}>Aula 2</option>
                    <option value={3}>Aula 3</option>
                    <option value={4}>Aula 4</option>
                    {courseFilter === 'TODA_ESCRITURA' && (
                      <>
                        <option value={5}>Aula 5</option>
                        <option value={6}>Aula 6</option>
                        <option value={7}>Aula 7</option>
                        <option value={8}>Aula 8</option>
                      </>
                    )}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Título do Material *</label>
              <input
                type="text"
                placeholder="Ex: Apostila Aula 1 - Arrependimento e Salvação"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-sm font-medium bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Descrição / Instrução (Opcional)</label>
              <input
                type="text"
                placeholder="Ex: Leitura obrigatória antes do próximo domingo"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-xs bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <LinkIcon className="w-3.5 h-3.5 text-ibzs-accent" />
                Link / URL do Arquivo * (Google Drive, DropBox, PDF URL, etc.)
              </label>
              <input
                type="url"
                placeholder="https://drive.google.com/file/d/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-ibzs-accent outline-none text-sm bg-white"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-ibzs-accent hover:bg-blue-700 text-white font-bold rounded-xl shadow text-sm transition"
            >
              Publicar Material para os Alunos
            </button>
          </form>

          {/* List of Published Materials */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-ibzs-navy text-sm uppercase tracking-wider">
              Materiais Já Publicados ({materials.length})
            </h4>

            <div className="space-y-2">
              {materials.map((mat) => (
                <div
                  key={mat.id}
                  className="p-3.5 rounded-2xl border border-gray-200 bg-white flex items-center justify-between gap-3 hover:border-blue-200 transition"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 bg-blue-100 text-ibzs-accent font-bold rounded">
                        {mat.type} {mat.lessonNumber ? `• Aula ${mat.lessonNumber}` : ''}
                      </span>
                      <h5 className="font-bold text-gray-900 text-sm">{mat.title}</h5>
                    </div>
                    <p className="text-xs text-gray-500">{mat.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={mat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Abrir Link"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => handleDeleteMaterial(mat.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Excluir Material"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-ibzs-navy hover:bg-blue-900 text-white font-bold text-sm"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
}
