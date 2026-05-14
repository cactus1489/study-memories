'use client';
import React from 'react';
import { Note } from '@/types';
import { Calendar, Tag, Trash2 } from 'lucide-react';

interface NoteListProps {
  notes: Note[];
  onDelete: (id: string) => void;
}

export default function NoteList({ notes, onDelete }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500">
        <p>기록된 노트가 없습니다.</p>
        <p className="text-sm">선택한 주제에 대한 새로운 내용을 추가해보세요.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <div key={note.id} className="premium-card">
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {note.importance === 'high' && (
                  <span className="tag tag-orange">중요</span>
                )}
                <span className="text-xs text-indigo-400 font-semibold">{note.subtopic}</span>
              </div>
              <h4 className="text-lg font-bold text-slate-100">{note.title}</h4>
            </div>
            <button 
              onClick={() => onDelete(note.id)}
              className="text-slate-600 hover:text-red-400 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <div className="text-sm text-slate-400 leading-relaxed whitespace-pre-wrap mb-4">
            {note.content}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-t border-[#2d323c] pt-4 mt-2">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(note.created_at).toLocaleDateString()}
            </span>
            {note.tags && note.tags.length > 0 && (
              <div className="flex gap-2">
                {note.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 opacity-70">
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
