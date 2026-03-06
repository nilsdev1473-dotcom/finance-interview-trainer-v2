# Finance Interview Trainer v2 — Cost-Optimized Edition

**Build Target:** Working demo with 66% cost reduction (Groq Hybrid + Supabase)

**Timeline:** 60-90 minutes

---

## Product Vision

AI-powered voice interview trainer for finance roles (IB/PE/hedge fund) with **10x better economics** via open-source LLMs while maintaining premium quality.

**Key Innovation:** Hybrid model architecture (Groq Llama 3 70B for evaluations, GPT-4 fallback for complex questions)

---

## User Journey

1. **Setup Form** → Job details, preparation context, CV upload
2. **Interview Session** → Voice Q&A with real-time evaluation
3. **Session Summary** → Performance dashboard with cost analytics

---

## Technical Architecture

### APIs & Services

**Evaluation (NEW):**
- Primary: Groq API (Llama 3.1 70B Versatile)
- Fallback: OpenAI GPT-4 (for complex topics)
- Cost: $0.59/1M tokens (50x cheaper than GPT-4)

**Speech-to-Text:**
- OpenAI Whisper API
- Cost: $0.006/minute

**Text-to-Speech:**
- OpenAI TTS (nova voice)
- Cost: $0.015/1K characters

**Database (NEW):**
- Supabase (PostgreSQL)
- Purpose: Collect Q&A pairs for future fine-tuning
- Schema: qa_pairs table (user_id, question, answer, score, feedback, model_used)

**Hosting:**
- Vercel (frontend + API routes)
- Edge functions for low latency

---

## Core Features

### 1. Cost-Optimized Evaluation Engine

**Hybrid Model Selection:**

```typescript
const COMPLEX_TOPICS = [
  'merger model',
  'accretion dilution', 
  'leveraged buyout',
  'cap table',
  'wacc calculation',
  'terminal value'
];

const isComplex = COMPLEX_TOPICS.some(topic => 
  question.toLowerCase().includes(topic)
);

const model = isComplex ? 'gpt-4' : 'groq-llama-3.1-70b';
```

**Evaluation Prompt (Same Quality as v1):**

```
You are an expert finance interviewer evaluating a candidate's answer.

Question: {question}
Answer: {transcribed_answer}
Rubric: {rubric}

Evaluate on:
- Technical accuracy (40%)
- Completeness (30%)
- Structure/clarity (20%)
- Industry terminology (10%)

Provide:
1. Score: 0-100
2. Strengths: 2-3 bullet points
3. Areas for improvement: 2-3 bullet points
4. Key concepts missed (if any)

Be constructive but honest. This is practice.
```

### 2. Data Collection Pipeline

**Save every Q&A interaction:**

```typescript
// After each evaluation
await supabase.from('qa_pairs').insert({
  user_id: userId,
  session_id: sessionId,
  question: question,
  user_answer: transcript,
  score: evaluation.score,
  feedback: evaluation.feedback,
  model_used: model, // 'groq' or 'gpt-4'
  cost_usd: calculatedCost,
  created_at: new Date().toISOString()
});
```

**Purpose:**
- Training data for Phase 2 fine-tuning
- Cost analytics
- User performance tracking
- A/B testing model quality

### 3. Cost Monitoring Dashboard (NEW)

**Display in Session Summary:**

```
💰 Session Cost Breakdown

Evaluation:  $0.03 (Groq Llama 3 70B)
Speech:      $0.09 (Whisper STT)
Voice:       $0.05 (OpenAI TTS)
─────────────────────────────────
Total:       $0.17 per session

vs OpenAI-only: $0.50 (66% savings ✓)
```

**Show model usage:**
- Questions evaluated by Groq: 12/15 (80%)
- Questions evaluated by GPT-4: 3/15 (20%) — complex topics

### 4. Premium UI/UX (Same as v1)

**Design System:**
- Bloomberg-style dashboards
- Navy/gold finance aesthetic
- IBM Plex Sans typography
- Glassmorphism voice controls
- Framer Motion animations
- Mobile-first responsive

**Voice Interface:**
- Animated microphone (pulse during listening)
- Voice waveform visualization
- Status badges (Idle/Listening/Thinking/Speaking)
- Loading states during evaluation

---

## User Stories (MVP)

### Setup & Configuration

**Story 1: Project Setup**
- Next.js 14 App Router + TypeScript
- Tailwind CSS + custom theme
- Groq SDK + OpenAI SDK
- Supabase client
- Framer Motion
- shadcn/ui components

**Story 2: Environment Variables**
```env
OPENAI_API_KEY=sk-...
GROQ_API_KEY=gsk_...
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

**Story 3: Supabase Schema**
```sql
create table qa_pairs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  session_id uuid not null,
  question text not null,
  user_answer text not null,
  score integer,
  feedback jsonb,
  model_used text,
  cost_usd numeric(10,6),
  created_at timestamp default now()
);

create index idx_qa_pairs_session on qa_pairs(session_id);
```

### Core Functionality

**Story 4: Hybrid Evaluation API Route**
- `/api/evaluate`
- POST: { question, answer, rubric }
- Logic: Detect complex topics → route to Groq or GPT-4
- Return: { score, strengths, improvements, model_used, cost }
- Save to Supabase

**Story 5: Speech-to-Text (Same as v1)**
- `/api/transcribe`
- POST: audio blob
- OpenAI Whisper
- Return: transcript

**Story 6: Text-to-Speech (Same as v1)**
- `/api/speak`
- POST: { text }
- OpenAI TTS (nova voice)
- Return: audio URL

**Story 7: Question Bank**
- 100 technical finance questions (same as v1)
- Categories: Valuation (25), Accounting (25), M&A (25), Markets (25)
- Difficulty levels: Easy, Medium, Hard
- Tag complex questions for GPT-4 routing

### Interview Experience

**Story 8: Setup Form (Same as v1)**
- Job role selection (IB, PE, Hedge Fund, etc.)
- Preparation notes textarea
- CV upload (optional)
- Session storage

**Story 9: Interview Screen**
- Display current question
- Voice recording button (animated)
- Real-time transcription display
- Evaluation results (score + feedback)
- Next question button
- Cost tracking (running total)

**Story 10: Voice Recording Hook**
```typescript
const { 
  isRecording, 
  startRecording, 
  stopRecording, 
  audioBlob 
} = useVoiceRecorder();
```

**Story 11: Evaluation Display**
- Score gauge (0-100 with color coding)
- Strengths (green checkmarks)
- Improvements (yellow highlights)
- Missed concepts (red bullets)
- Model used badge (Groq/GPT-4)
- Cost for this question

### Session Summary

**Story 12: Performance Dashboard**
- Overall score (average)
- Radar chart (Valuation, Accounting, M&A, Markets)
- Score distribution (bar chart)
- Progress over time (line chart)
- Strengths/weaknesses summary

**Story 13: Cost Analytics Dashboard (NEW)**
- Total session cost
- Cost breakdown (evaluation/STT/TTS)
- Model usage distribution (Groq vs GPT-4)
- Cost per question
- Savings vs OpenAI-only
- Projected monthly cost at scale

**Story 14: Export & Sharing**
- Download PDF report
- Share results (unique link)
- Email summary (optional)

---

## Design System

### Typography
- **Headings:** IBM Plex Sans (700)
- **Body:** IBM Plex Sans (400)
- **Mono:** IBM Plex Mono (code/data)

### Colors (Finance Premium)
```css
--primary: 220 90% 50% (navy blue)
--secondary: 43 100% 50% (gold)
--success: 142 71% 45% (green)
--warning: 38 92% 50% (orange)
--danger: 0 84% 60% (red)
--background: 222 47% 11% (dark navy)
--card: 217 33% 17% (card blue)
--border: 215 20% 30% (subtle blue)
```

### Components (shadcn/ui base)
- Button (with loading states)
- Input (with validation)
- Card (glassmorphism)
- Progress (animated)
- Badge (status indicators)
- Toast (notifications)

### Animations (Framer Motion)
- Voice pulse (during recording)
- Score counter (count-up animation)
- Card entrance (stagger children)
- Waveform visualization
- Loading spinner (custom)

---

## Acceptance Criteria

### Functional Requirements

✓ User can complete full interview session (15 questions)  
✓ Voice recording works on desktop + mobile  
✓ Transcription accuracy ≥ 95% (English)  
✓ Evaluation uses Groq for simple questions, GPT-4 for complex  
✓ All Q&A pairs saved to Supabase  
✓ Cost tracking accurate (±$0.01)  
✓ Session summary shows performance + cost analytics  
✓ Works offline-first (with graceful degradation)  

### Non-Functional Requirements

✓ Page load < 2s (Lighthouse: 90+ performance)  
✓ API response time < 3s for evaluation  
✓ Mobile responsive (works on iOS + Android)  
✓ Accessible (WCAG AA minimum)  
✓ TypeScript: no errors  
✓ ESLint: no warnings  
✓ Secure (API keys server-side only)  

### Cost Requirements (NEW)

✓ Session cost < $0.20 (target: $0.17)  
✓ 70%+ questions use Groq (not GPT-4)  
✓ Cost dashboard accurate  
✓ Cost per question visible to user  
✓ Savings calculation displayed  

---

## Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui

**Backend:**
- Next.js API Routes (serverless)
- Groq SDK (Llama 3.1 70B)
- OpenAI SDK (Whisper, TTS, GPT-4 fallback)
- Supabase (PostgreSQL)

**Deployment:**
- Vercel (frontend + API)
- Supabase (hosted database)

---

## Environment Setup

```bash
# Required API keys
OPENAI_API_KEY=sk-...
GROQ_API_KEY=gsk_...
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# Optional
NEXT_PUBLIC_APP_URL=https://finance-trainer.vercel.app
```

---

## Success Metrics

**Phase 1 (This Build):**
- ✓ Working demo deployed to Vercel
- ✓ Cost < $0.20 per session
- ✓ Groq handles 70%+ questions
- ✓ Data collection pipeline works

**Phase 2 (After Launch):**
- 100+ real users
- 500+ Q&A pairs collected
- User satisfaction ≥ 4.0/5
- Cost savings validated (66%+ vs OpenAI-only)

---

## Known Limitations & Future Work

**Current (v2 MVP):**
- No user authentication (sessions are anonymous)
- No fine-tuned model yet (using Groq Llama 3 70B base)
- No retry logic for API failures
- No rate limiting

**Future (v3+):**
- User accounts (save progress)
- Fine-tuned Llama 3 8B (Phase 2 migration)
- Multi-language support
- Custom question banks
- Interview recording playback

---

## Deployment Checklist

- [ ] Supabase project created
- [ ] Database schema applied
- [ ] Environment variables set in Vercel
- [ ] Groq API key tested
- [ ] OpenAI API key tested
- [ ] Supabase connection tested
- [ ] Build passes (`npm run build`)
- [ ] TypeScript checks pass
- [ ] Deploy to Vercel
- [ ] Test full flow on production
- [ ] Share working URL

---

## Definition of Done

- All 14 stories complete
- Deployed to Vercel (public URL)
- Full interview session works end-to-end
- Cost tracking accurate
- Data saved to Supabase
- Mobile responsive
- No TypeScript errors
- README with setup instructions
