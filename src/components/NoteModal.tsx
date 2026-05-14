'use client';
import React from 'react';
import { Note } from '@/types';
import { Calendar, Tag, X } from 'lucide-react';

interface NoteModalProps {
  note: Note | null;
  onClose: () => void;
}

export default function NoteModal({ note, onClose }: NoteModalProps) {
  if (!note) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <X size={24} />
        </button>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#5e6ad2', fontWeight: 'bold', textTransform: 'uppercase' }}>
              {note.subtopic}
            </span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>{note.title}</h2>
        </div>

        <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', borderLeft: '3px solid #5e6ad2', marginBottom: '1.5rem', color: '#cbd5e1', whiteSpace: 'pre-wrap' }}>
          {note.content}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid #2d323c', paddingTop: '1rem', fontSize: '0.8rem', color: '#64748b' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Calendar size={14} />
            {new Date(note.created_at).toLocaleDateString()}
          </span>
          {note.tags && note.tags.length > 0 && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {note.tags.map(tag => (
                <span key={tag} style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', background: '#1e293b', padding: '2px 8px', borderRadius: '4px' }}>
                  <Tag size={12} /> {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
