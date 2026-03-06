'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { getRandomQuestions, type FinanceQuestion } from '@/lib/questions';

interface Evaluation {
  score: number;
  strengths: string[];
  improvements: string[];
  missedConcepts: string[];
}

interface EvaluationResponse {
  evaluation: Evaluation;
  modelUsed: string;
  cost: number;
}

export default function InterviewPage() {
  const [questions, setQuestions] = useState<FinanceQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [evaluation, setEvaluation] = useState<EvaluationResponse | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);

  useEffect(() => {
    setQuestions(getRandomQuestions(15));
  }, []);

  const currentQuestion = questions[currentIndex];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        await transcribeAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setTranscript('');
      setEvaluation(null);
    } catch (error) {
      console.error('Recording error:', error);
      alert('Microphone access denied or not available');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'audio.webm');

      const res = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      setTranscript(data.transcript || '');
      
      if (data.transcript) {
        await evaluateAnswer(data.transcript);
      }
    } catch (error) {
      console.error('Transcription error:', error);
      alert('Transcription failed');
    }
  };

  const evaluateAnswer = async (answer: string) => {
    if (!currentQuestion) return;
    
    setIsEvaluating(true);
    try {
      const res = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.question,
          answer,
          rubric: currentQuestion.rubric,
        }),
      });

      const data = await res.json();
      setEvaluation(data);
    } catch (error) {
      console.error('Evaluation error:', error);
      alert('Evaluation failed');
    } finally {
      setIsEvaluating(false);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setTranscript('');
      setEvaluation(null);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Finance Interview Trainer v2</h1>
          <div className="flex items-center gap-4">
            <Progress value={(currentIndex / questions.length) * 100} />
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
        </motion.div>

        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="mb-6 p-6">
            <div className="flex items-start justify-between mb-4">
              <Badge variant="info">{currentQuestion.category}</Badge>
              <Badge variant={
                currentQuestion.difficulty === 'Easy' ? 'success' :
                currentQuestion.difficulty === 'Medium' ? 'warning' : 'danger'
              }>
                {currentQuestion.difficulty}
              </Badge>
            </div>
            <h2 className="text-xl font-semibold mb-4">{currentQuestion.question}</h2>
            
            <div className="flex flex-col items-center gap-4 my-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isEvaluating}
                className={`relative rounded-full p-8 transition-all ${
                  isRecording 
                    ? 'bg-danger text-danger-foreground' 
                    : 'bg-primary text-primary-foreground'
                }`}
              >
                {isRecording ? (
                  <>
                    <div className="absolute inset-0 rounded-full bg-danger animate-ping opacity-30" />
                    <MicOff className="relative w-8 h-8" />
                  </>
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </motion.button>
              <p className="text-sm text-muted-foreground">
                {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
              </p>
            </div>

            {transcript && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 p-4 bg-accent rounded-lg"
              >
                <p className="text-sm font-semibold mb-2">Your Answer:</p>
                <p className="text-sm">{transcript}</p>
              </motion.div>
            )}

            {isEvaluating && (
              <div className="text-center py-4">
                <p className="text-sm text-muted-foreground">Evaluating...</p>
              </div>
            )}

            {evaluation && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Score</h3>
                  <span className="text-3xl font-bold text-primary">
                    {evaluation.evaluation?.score || 0}/100
                  </span>
                </div>

                {evaluation.evaluation?.strengths?.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-success mb-2">Strengths:</p>
                    <ul className="text-sm space-y-1">
                      {evaluation.evaluation.strengths.map((s: string, i: number) => (
                        <li key={i} className="text-muted-foreground">• {s}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {evaluation.evaluation?.improvements?.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-warning mb-2">Areas to Improve:</p>
                    <ul className="text-sm space-y-1">
                      {evaluation.evaluation.improvements.map((s: string, i: number) => (
                        <li key={i} className="text-muted-foreground">• {s}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t">
                  <p className="text-xs text-muted-foreground">
                    Model: {evaluation.modelUsed} • Cost: ${evaluation.cost?.toFixed(4)}
                  </p>
                  <Button onClick={nextQuestion} disabled={currentIndex >= questions.length - 1}>
                    Next Question <SkipForward className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
