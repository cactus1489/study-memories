'use client';
import React, { useState } from 'react';
import { Send, Sparkles, X } from 'lucide-react';

interface NoteEditorProps {
  onSave: (note: { title: string; content: string; subject_id: string; subtopic: string }) => void;
  isProcessing: boolean;
}

export default function NoteEditor({ onSave, isProcessing }: NoteEditorProps) {
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;
    onSave({ title: '새로운 정리', content, subject_id: '', subtopic: '' });
    setContent('');
  };

  return (
    <div className="premium-card animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-400" /> AI ADsP 학습 도우미
        </h3>
      </div>
      
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="여기에 ADsP 기출문제, 개념, 혹은 요약하고 싶은 내용을 자유롭게 입력하세요. Gemini AI가 실시간으로 분석하여 오른쪽 지식 인덱스에 자동으로 분류 및 저장합니다."
        className="w-full h-96 bg-[#1a1d23] border border-[#2d323c] rounded-xl p-4 text-sm text-slate-300 focus:ring-1 focus:ring-indigo-500 outline-none resize-none transition-all mb-4"
      />

      <div className="flex justify-end gap-3">
        <button 
          onClick={handleSubmit}
          disabled={isProcessing || !content.trim()}
          className={`btn-primary flex items-center gap-2 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isProcessing ? 'AI 분석 중...' : '자동 분류 및 저장'}
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
