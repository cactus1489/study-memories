'use client';
import React from 'react';
import { ADSP_SUBJECTS } from '@/data/adsp';
import { Book, Hash, Search } from 'lucide-react';

interface SidebarProps {
  selectedSubjectId: string | null;
  selectedSubtopic: string | null;
  onSelect: (subjectId: string, subtopic: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export default function Sidebar({ 
  selectedSubjectId, 
  selectedSubtopic, 
  onSelect,
  searchQuery,
  setSearchQuery
}: SidebarProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '1.5rem' }}>
        <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#7b86e0' }}>
          <Book size={20} /> Study Note
        </h1>
      </div>

      <div style={{ padding: '0 1rem', marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '10px', color: '#64748b' }} />
          <input
            type="text"
            placeholder="개념 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              background: '#2a2f3a', 
              border: 'none', 
              borderRadius: '6px', 
              padding: '8px 8px 8px 32px', 
              fontSize: '0.85rem', 
              color: '#fff',
              outline: 'none'
            }}
          />
        </div>
      </div>

      <nav style={{ flex: 1, overflowY: 'auto', padding: '0 0.5rem' }}>
        {ADSP_SUBJECTS.map((subject) => (
          <div key={subject.id} style={{ marginBottom: '1.5rem' }}>
            <div style={{ padding: '0 1rem', fontSize: '0.7rem', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
              {subject.name}
            </div>
            {subject.subtopics.map((sub) => (
              <div
                key={sub}
                onClick={() => onSelect(subject.id, sub)}
                className={`sidebar-item ${
                  selectedSubjectId === subject.id && selectedSubtopic === sub ? 'active' : ''
                }`}
              >
                <Hash size={14} style={{ marginRight: '8px', opacity: 0.5 }} />
                {sub}
              </div>
            ))}
          </div>
        ))}
      </nav>

      <div style={{ padding: '1rem', borderTop: '1px solid #2d323c', fontSize: '0.8rem', color: '#64748b' }}>
        ADsP AI Helper v1.0
      </div>
    </div>
  );
}
