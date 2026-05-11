"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Settings,
  Download,
  Copy,
  Check,
  Search,
  Filter,
  User,
  Clock,
  Languages,
  Sparkles,
  Wand2,
  Scissors,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Edit3,
  Save,
  RotateCcw,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { formatDuration, getSpeakerColor } from "@/lib/utils";
import toast from "react-hot-toast";
import Link from "next/link";

// Demo transcript data
const demoTranscript = {
  id: "trans-001",
  audioId: "audio-001",
  language: "id",
  speakers: [
    { id: "spk-1", name: "Host", color: "#a855f7" },
    { id: "spk-2", name: "Guest", color: "#3b82f6" },
  ],
  segments: [
    { id: "seg-1", start: 0, end: 4.5, text: "Selamat datang kembali di Podcast Tech Indonesia!", speakerId: "spk-1", confidence: 0.98, words: [] },
    { id: "seg-2", start: 4.5, end: 9.2, text: "Halo semuanya, senang bisa hadir di episode kali ini.", speakerId: "spk-2", confidence: 0.95, words: [] },
    { id: "seg-3", start: 9.2, end: 15.8, text: "Kita akan membahas tentang perkembangan AI di Indonesia dan bagaimana teknologi ini mengubah cara kita bekerja.", speakerId: "spk-1", confidence: 0.97, words: [] },
    { id: "seg-4", start: 15.8, end: 22.3, text: "Betul sekali. AI sudah menjadi bagian penting dari ekosistem teknologi kita sekarang.", speakerId: "spk-2", confidence: 0.96, words: [] },
    { id: "seg-5", start: 22.3, end: 28.7, text: "Menurut data terbaru, adopsi AI di Indonesia meningkat 300% dalam dua tahun terakhir.", speakerId: "spk-1", confidence: 0.99, words: [] },
    { id: "seg-6", start: 28.7, end: 35.2, text: "Angka yang sangat impressive! Ini menunjukkan bahwa Indonesia siap untuk revolusi AI.", speakerId: "spk-2", confidence: 0.94, words: [] },
    { id: "seg-7", start: 35.2, end: 42.1, text: "Tapi tentu saja ada tantangan. Kita perlu infrastruktur yang lebih baik dan talenta yang lebih banyak.", speakerId: "spk-1", confidence: 0.97, words: [] },
    { id: "seg-8", start: 42.1, end: 48.5, text: "Saya setuju. Investasi dalam pendidikan dan pelatihan AI sangat penting untuk masa depan kita.", speakerId: "spk-2", confidence: 0.96, words: [] },
    { id: "seg-9", start: 48.5, end: 55.3, text: "Nah, untuk para pendengar yang ingin belajar AI, ada banyak resource gratis yang tersedia online.", speakerId: "spk-1", confidence: 0.98, words: [] },
    { id: "seg-10", start: 55.3, end: 62.8, text: "Betul. Saya merekomendasikan platform seperti Coursera, edX, dan juga komunitas lokal di Indonesia.", speakerId: "spk-2", confidence: 0.95, words: [] },
  ],
  fullText: "Selamat datang kembali di Podcast Tech Indonesia! Halo semuanya, senang bisa hadir di episode kali ini. Kita akan membahas tentang perkembangan AI di Indonesia dan bagaimana teknologi ini mengubah cara kita bekerja. Betul sekali. AI sudah menjadi bagian penting dari ekosistem teknologi kita sekarang. Menurut data terbaru, adopsi AI di Indonesia meningkat 300% dalam dua tahun terakhir. Angka yang sangat impressive! Ini menunjukkan bahwa Indonesia siap untuk revolusi AI. Tapi tentu saja ada tantangan. Kita perlu infrastruktur yang lebih baik dan talenta yang lebih banyak. Saya setuju. Investasi dalam pendidikan dan pelatihan AI sangat penting untuk masa depan kita. Nah, untuk para pendengar yang ingin belajar AI, ada banyak resource gratis yang tersedia online. Betul. Saya merekomendasikan platform seperti Coursera, edX, dan juga komunitas lokal di Indonesia.",
  summary: {
    shortSummary: "Diskusi tentang perkembangan AI di Indonesia, peningkatan adopsi 300% dalam 2 tahun, dan pentingnya investasi dalam pendidikan AI.",
    keyPoints: [
      "Adopsi AI di Indonesia meningkat 300% dalam 2 tahun",
      "Indonesia siap untuk revolusi AI",
      "Tantangan utama: infrastruktur dan talenta",
      "Investasi pendidikan AI sangat penting",
      "Banyak resource gratis tersedia untuk belajar AI",
    ],
    bestQuotes: [
      "Angka yang sangat impressive! Ini menunjukkan bahwa Indonesia siap untuk revolusi AI.",
      "Investasi dalam pendidikan dan pelatihan AI sangat penting untuk masa depan kita.",
    ],
    keywords: ["AI", "Indonesia", "teknologi", "edukasi", "revolusi", "infrastruktur"],
    suggestedTitle: "Revolusi AI di Indonesia: Tantangan dan Peluang",
    caption: "Podcast Tech Indonesia membahas perkembangan pesat adopsi AI di tanah air dan apa yang perlu disiapkan untuk masa depan.",
    description: "Episode ini membahas pertumbuhan adopsi AI di Indonesia yang mencapai 300% dalam dua tahun terakhir, tantangan infrastruktur dan talenta, serta sumber daya belajar AI yang tersedia.",
  },
};

export default function TranscriptPage() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [activeSegment, setActiveSegment] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>("all");
  const [copied, setCopied] = useState(false);
  const [showSummary, setShowSummary] = useState(true);
  const [editingSegment, setEditingSegment] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [segments, setSegments] = useState(demoTranscript.segments);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const segmentRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const progressInterval = useRef<NodeJS.Timeout>();

  const duration = 62.8;

  // Simulate audio playback
  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1 * playbackSpeed;
        });
      }, 100);
    } else {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    }
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying, playbackSpeed, duration]);

  // Auto-scroll to active segment
  useEffect(() => {
    const active = segments.find(
      (s) => currentTime >= s.start && currentTime <= s.end
    );
    if (active) {
      setActiveSegment(active.id);
      const el = segmentRefs.current.get(active.id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [currentTime, segments]);

  const handleSegmentClick = (segmentId: string) => {
    const segment = segments.find((s) => s.id === segmentId);
    if (segment) {
      setCurrentTime(segment.start);
      setIsPlaying(true);
    }
  };

  const handleCopyTranscript = () => {
    navigator.clipboard.writeText(demoTranscript.fullText);
    setCopied(true);
    toast.success("Transcript copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveEdit = (segmentId: string) => {
    setSegments((prev) =>
      prev.map((s) => (s.id === segmentId ? { ...s, text: editText } : s))
    );
    setEditingSegment(null);
    toast.success("Changes saved");
  };

  const filteredSegments = segments.filter((segment) => {
    const matchesSearch = segment.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpeaker = selectedSpeaker === "all" || segment.speakerId === selectedSpeaker;
    return matchesSearch && matchesSpeaker;
  });

  const waveformBars = 60;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold mb-2">Transcript Editor</h1>
          <p className="text-gray-400">Edit, search, and sync with audio playback</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2" onClick={handleCopyTranscript}>
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Link href="/dashboard/highlight">
            <Button variant="neon" size="sm" className="gap-2">
              <Sparkles className="w-4 h-4" />
              AI Highlights
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Transcript Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* Audio Player */}
          <Card glass>
            <CardContent className="p-4">
              <div className="flex items-center gap-4 mb-4">
                <button
                  onClick={() => setCurrentTime(Math.max(0, currentTime - 5))}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <button
                  onClick={() => setCurrentTime(Math.min(duration, currentTime + 5))}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>

                <div className="flex-1">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>{formatDuration(currentTime)}</span>
                    <span>{formatDuration(duration)}</span>
                  </div>
                  <Slider
                    value={[currentTime]}
                    max={duration}
                    step={0.1}
                    onValueChange={(v) => setCurrentTime(v[0])}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <Select value={playbackSpeed.toString()} onValueChange={(v) => setPlaybackSpeed(Number(v))}>
                    <SelectTrigger className="w-20 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.5">0.5x</SelectItem>
                      <SelectItem value="0.75">0.75x</SelectItem>
                      <SelectItem value="1">1x</SelectItem>
                      <SelectItem value="1.25">1.25x</SelectItem>
                      <SelectItem value="1.5">1.5x</SelectItem>
                      <SelectItem value="2">2x</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Waveform Visualization */}
              <div className="h-16 flex items-center gap-0.5">
                {[...Array(waveformBars)].map((_, i) => {
                  const barTime = (i / waveformBars) * duration;
                  const isActive = currentTime >= barTime;
                  const height = Math.max(4, Math.sin(i * 0.3) * 20 + 25 + Math.random() * 15);

                  return (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-full"
                      style={{
                        height: isPlaying && isActive ? height : height * 0.6,
                        background: isActive
                          ? "linear-gradient(to top, #a855f7, #3b82f6)"
                          : "rgba(255,255,255,0.1)",
                      }}
                      animate={{
                        height: isPlaying && isActive ? [height * 0.8, height, height * 0.8] : height * 0.6,
                      }}
                      transition={{
                        duration: 0.3,
                        repeat: isPlaying && isActive ? Infinity : 0,
                        delay: i * 0.01,
                      }}
                    />
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Search & Filter */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                placeholder="Search transcript..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedSpeaker} onValueChange={setSelectedSpeaker}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Speakers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Speakers</SelectItem>
                {demoTranscript.speakers.map((speaker) => (
                  <SelectItem key={speaker.id} value={speaker.id}>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: speaker.color }} />
                      {speaker.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Transcript Segments */}
          <Card glass className="max-h-[600px] overflow-y-auto">
            <CardContent className="p-4 space-y-2">
              {filteredSegments.map((segment, index) => {
                const speaker = demoTranscript.speakers.find((s) => s.id === segment.speakerId);
                const isActive = activeSegment === segment.id;

                return (
                  <motion.div
                    key={segment.id}
                    ref={(el) => {
                      if (el) segmentRefs.current.set(segment.id, el);
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    onClick={() => handleSegmentClick(segment.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 border border-neon-purple/30"
                        : "hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSegmentClick(segment.id);
                          }}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono bg-white/10 hover:bg-white/20 transition-colors"
                        >
                          <Play className="w-3 h-3" />
                        </button>
                        <span className="text-xs text-gray-500 font-mono">
                          {formatDuration(segment.start)}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge
                            variant="outline"
                            className="text-xs gap-1"
                            style={{ borderColor: speaker?.color, color: speaker?.color }}
                          >
                            <User className="w-3 h-3" />
                            {speaker?.name}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatDuration(segment.end - segment.start)}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {(segment.confidence * 100).toFixed(0)}%
                          </Badge>
                        </div>

                        {editingSegment === segment.id ? (
                          <div className="flex gap-2">
                            <Input
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="flex-1"
                              autoFocus
                            />
                            <Button
                              size="sm"
                              variant="neon"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSaveEdit(segment.id);
                              }}
                            >
                              <Save className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingSegment(null);
                              }}
                            >
                              <RotateCcw className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <p className="text-sm leading-relaxed">
                            {segment.text}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingSegment(segment.id);
                          setEditText(segment.text);
                        }}
                        className="p-1 rounded hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Edit3 className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-4">
          {/* AI Summary */}
          <Card glass>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-neon-purple" />
                  AI Summary
                </CardTitle>
                <button
                  onClick={() => setShowSummary(!showSummary)}
                  className="p-1 rounded hover:bg-white/10"
                >
                  {showSummary ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </CardHeader>
            {showSummary && (
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {demoTranscript.summary.shortSummary}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Wand2 className="w-4 h-4 text-neon-blue" />
                    Key Points
                  </h4>
                  <ul className="space-y-1.5">
                    {demoTranscript.summary.keyPoints.map((point, i) => (
                      <li key={i} className="text-xs text-gray-400 flex items-start gap-2">
                        <span className="text-neon-purple mt-0.5">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-neon-cyan" />
                    Best Quotes
                  </h4>
                  {demoTranscript.summary.bestQuotes.map((quote, i) => (
                    <div key={i} className="p-2 rounded-lg bg-white/5 mb-2">
                      <p className="text-xs text-gray-300 italic">"{quote}"</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Keywords</h4>
                  <div className="flex flex-wrap gap-1">
                    {demoTranscript.summary.keywords.map((keyword) => (
                      <Badge key={keyword} variant="neon" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <h4 className="text-sm font-medium mb-1">Suggested Title</h4>
                  <p className="text-sm text-neon-purple">{demoTranscript.summary.suggestedTitle}</p>
                </div>

                <Button variant="outline" size="sm" className="w-full gap-2" onClick={handleCopyTranscript}>
                  <Copy className="w-4 h-4" />
                  Copy All Summary
                </Button>
              </CardContent>
            )}
          </Card>

          {/* Speakers */}
          <Card glass>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-neon-blue" />
                Speakers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {demoTranscript.speakers.map((speaker) => {
                const count = segments.filter((s) => s.speakerId === speaker.id).length;
                return (
                  <div key={speaker.id} className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: speaker.color }}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{speaker.name}</p>
                      <p className="text-xs text-gray-500">{count} segments</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Language Info */}
          <Card glass>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Languages className="w-5 h-5 text-neon-cyan" />
                <div>
                  <p className="text-sm font-medium">Bahasa Indonesia</p>
                  <p className="text-xs text-gray-500">Detected automatically</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Link href="/dashboard/highlight">
            <Button variant="neon" className="w-full gap-2">
              <Scissors className="w-4 h-4" />
              Generate AI Highlights
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}