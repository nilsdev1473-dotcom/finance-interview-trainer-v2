CREATE TABLE IF NOT EXISTS qa_pairs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  session_id UUID NOT NULL,
  question TEXT NOT NULL,
  user_answer TEXT NOT NULL,
  score INTEGER CHECK (score >= 0 AND score <= 100),
  feedback JSONB,
  model_used TEXT CHECK (model_used IN ('groq', 'gpt-4')),
  cost_usd NUMERIC(10, 6),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_qa_pairs_session ON qa_pairs(session_id);
