export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  plan: "free" | "pro" | "enterprise";
  usage: {
    uploads: number;
    minutesProcessed: number;
    lastReset: string;
  };
}

export interface AudioFile {
  id: string;
  name: string;
  size: number;
  duration: number;
  format: string;
  url: string;
  status: "uploading" | "processing" | "transcribing" | "completed" | "error";
  progress: number;
  createdAt: string;
  userId: string;
}

export interface Transcript {
  id: string;
  audioId: string;
  segments: TranscriptSegment[];
  language: string;
  speakers: Speaker[];
  fullText: string;
  summary?: TranscriptSummary;
  createdAt: string;
}

export interface TranscriptSegment {
  id: string;
  start: number;
  end: number;
  text: string;
  speakerId?: string;
  confidence: number;
  words: Word[];
}

export interface Word {
  text: string;
  start: number;
  end: number;
  confidence: number;
}

export interface Speaker {
  id: string;
  name: string;
  color: string;
}

export interface TranscriptSummary {
  shortSummary: string;
  keyPoints: string[];
  bestQuotes: string[];
  keywords: string[];
  suggestedTitle: string;
  caption: string;
  description: string;
}

export interface Highlight {
  id: string;
  audioId: string;
  segments: HighlightSegment[];
  duration: number;
  targetDuration: number;
  status: "analyzing" | "ready" | "compiling" | "completed";
  score: number;
  createdAt: string;
}

export interface HighlightSegment {
  id: string;
  start: number;
  end: number;
  text: string;
  speakerId?: string;
  score: number;
  reasons: string[];
  audioQuality: number;
  emotionIntensity: number;
  clarity: number;
  energy: number;
}

export interface ExportOptions {
  format: "mp3" | "wav" | "mp4" | "txt" | "srt" | "docx" | "json";
  includeTranscript: boolean;
  includeHighlights: boolean;
  includeSubtitles: boolean;
  quality: "high" | "medium" | "low";
}

export interface ProcessingJob {
  id: string;
  audioId: string;
  type: "transcription" | "highlight" | "compilation" | "export";
  status: "queued" | "processing" | "completed" | "failed";
  progress: number;
  message: string;
  result?: any;
  error?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WaveformData {
  peaks: number[];
  duration: number;
  sampleRate: number;
}

export interface AudioAnalysis {
  silenceSegments: { start: number; end: number }[];
  fillerWords: { word: string; timestamp: number }[];
  profanity: { word: string; timestamp: number }[];
  chapters: { title: string; start: number; end: number }[];
  sentiment: { timestamp: number; score: number }[];
  emotionTimeline: { timestamp: number; emotion: string; intensity: number }[];
  viralMoments: { start: number; end: number; score: number; reason: string }[];
}