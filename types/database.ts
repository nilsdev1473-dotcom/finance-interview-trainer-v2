export interface EvaluationFeedback {
  strengths: string[];
  improvements: string[];
  missedConcepts: string[];
}

export interface QAPair {
  id: string;
  user_id: string | null;
  session_id: string;
  question: string;
  user_answer: string;
  score: number | null;
  feedback: EvaluationFeedback | null;
  model_used: 'groq' | 'gpt-4' | null;
  cost_usd: number | null;
  created_at: string;
}

export type QAPairInsert = Omit<QAPair, 'id' | 'created_at'>;

export interface Database {
  public: {
    Tables: {
      qa_pairs: {
        Row: QAPair;
        Insert: QAPairInsert;
        Update: Partial<QAPairInsert>;
      };
    };
  };
}
