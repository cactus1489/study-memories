'use client';
import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import NoteEditor from '@/components/NoteEditor';
import NoteModal from '@/components/NoteModal';
import { Note } from '@/types';
import { SAMPLE_NOTES, ADSP_SUBJECTS } from '@/data/adsp';
import { classifyNoteWithGemini } from '@/lib/gemini';
import { ChevronRight, List, Search } from 'lucide-react';

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>('1');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string | null>('데이터의 이해');
  const [searchQuery, setSearchQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  useEffect(() => {
    const savedNotes = localStorage.getItem('adsp-notes');
    if (savedNotes) setNotes(JSON.parse(savedNotes));
    else setNotes(SAMPLE_NOTES);
  }, []);

  useEffect(() => {
    if (notes.length > 0) localStorage.setItem('adsp-notes', JSON.stringify(notes));
  }, [notes]);

  const handleSelectTopic = (subjectId: string, subtopic: string) => {
    setSelectedSubjectId(subjectId);
    setSelectedSubtopic(subtopic);
    setSearchQuery('');
  };

  const handleSaveNote = async (input: { content: string }) => {
    setIsProcessing(true);
    try {
      const aiResult = await classifyNoteWithGemini(input.content);
      const newNote: Note = {
        id: Date.now().toString(),
        subject_id: aiResult.subject_id,
        subtopic: aiResult.subtopic,
        title: aiResult.title,
        content: aiResult.summary,
        importance: aiResult.importance,
        created_at: new Date().toISOString(),
        tags: aiResult.tags
      };
      setNotes(prev => [newNote, ...prev]);
      setSelectedSubjectId(newNote.subject_id);
      setSelectedSubtopic(newNote.subtopic);
      setSelectedNote(newNote);
    } catch (error) {
      console.error('Error processing note:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          note.content.toLowerCase().includes(searchQuery.toLowerCase());
    if (searchQuery) return matchesSearch;
    return note.subject_id === selectedSubjectId && note.subtopic === selectedSubtopic;
  });

  return (
    <div className="app-container">
      {/* Sidebar - Left */}
      <div className="sidebar">
        <Sidebar 
          selectedSubjectId={selectedSubjectId}
          selectedSubtopic={selectedSubtopic}
          onSelect={handleSelectTopic}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      </div>

      {/* Main Content - Center */}
      <main className="main-content">
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>ADsP 학습 워크스페이스</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>기록된 내용은 AI가 자동 분류하여 인덱스에 저장합니다.</p>
        </header>

        <NoteEditor onSave={handleSaveNote} isProcessing={isProcessing} />
      </main>

      {/* Right Index Panel */}
      <aside className="right-panel">
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #2d323c', background: '#1a1d23' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <List size={18} color="#5e6ad2" /> 지식 인덱스
          </h3>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => (
              <div 
                key={note.id}
                onClick={() => setSelectedNote(note)}
                className="card"
                style={{ cursor: 'pointer', transition: 'all 0.2s', padding: '0.8rem' }}
              >
                <div style={{ fontSize: '0.7rem', color: '#5e6ad2', fontWeight: 'bold', marginBottom: '0.3rem' }}>
                  {note.subtopic}
                </div>
                <h4 style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '0.3rem' }}>{note.title}</h4>
                <p style={{ fontSize: '0.8rem', color: '#64748b', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {note.content}
                </p>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', color: '#475569', marginTop: '3rem' }}>
               <p style={{ fontSize: '0.9rem' }}>저장된 지식이 없습니다.</p>
            </div>
          )}
        </div>
      </aside>

      {/* Popup Modal */}
      <NoteModal 
        note={selectedNote} 
        onClose={() => setSelectedNote(null)} 
      />
    </div>
  );
}
