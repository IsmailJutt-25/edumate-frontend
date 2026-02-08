export interface MCQ {
  question: string;
  options: string[];
  answer: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface StudyData {
  notes: string[];
  mcqs: MCQ[];
  flashcards: Flashcard[];
}

export interface GenerationResponse {
  success: boolean;
  data?: StudyData;
  error?: string;
}
