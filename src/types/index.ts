export interface Subject {
  id: string;
  name: string;
  subtopics: string[];
}

export interface Note {
  id: string;
  subject_id: string;
  subtopic: string;
  title: string;
  content: string;
  importance: 'low' | 'medium' | 'high';
  created_at: string;
  tags?: string[];
}
