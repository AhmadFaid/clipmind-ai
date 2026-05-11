"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Scissors,
  Play,
  Pause,
  Clock,
  Volume2,
  Star,
  Zap,
  Heart,
  TrendingUp,
  AlertCircle,
  Check,
  ArrowRight,
  Download,
  Wand2,
  Music,
  Sliders,
  ChevronDown,
  ChevronUp,
  Trash2,
  GripVertical,
  RefreshCw,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { formatDuration } from "@/lib/utils";
import toast from "react-hot-toast";
import Link from "next/link";

// Demo highlight segments with AI analysis
const demoHighlights = [
  {
    id: "hl-1",
    start: 9.2,
    end: 15.8,
    text: "Kita akan membahas tentang perkembangan AI di Indonesia dan bagaimana teknologi ini mengubah cara kita bekerja.",
    speakerId: "spk-1",
    score: 92,
    reasons: ["Clear introduction", "Strong topic statement", "High energy"],
    audioQuality: 95,
    emotionIntensity: 78,
    clarity: 96,
    energy: 85,
    selected: true,
    order: 1,
  },
  {
    id: "hl-2",
    start: 22.3,
    end: 28.7,
    text: "Menurut data terbaru, adopsi AI di Indonesia meningkat 300% dalam dua tahun terakhir.",
    speakerId: "spk-1",
    score: 96,
    reasons: ["Impressive statistic", "High clarity", "Viral potential"],
    audioQuality: 98,
    emotionIntensity: 82,
    clarity: 99,
    energy: 90,
    selected: true,
    order: 2,
  },
  {
    id: "hl-3",
    start: 28.7,
    end: 35.2,
    text: "Angka yang sangat impressive! Ini menunjukkan bahwa Indonesia siap untuk revolusi AI.",
    speakerId: "spk-2",
    score: 94,
    reasons: ["Emotional reaction", "Strong intonation", "Memorable phrase"],
    audioQuality: 94,
    emotionIntensity: 95,
    clarity: 92,
    energy: 88,
    selected: true,
    order: 3,
  },
  {
    id: "hl-4",
    start: 35.2,
    end: 42.1,
    text: "Tapi tentu saja ada tantangan. Kita perlu infrastruktur yang lebih baik dan talenta yang lebih banyak.",
    speakerId: "spk-1",
    score: 88,
    reasons: ["Balanced perspective", "Clear articulation"],
    audioQuality: 92,
    emotionIntensity: 65,
    clarity: 94,
    energy: 72,
    selected: false,
    order: 4,
  },
  {
    id: "hl-5",
    start: 42.1,
    end: 48.5,
    text: "Saya setuju. Investasi dalam pendidikan dan pelatihan AI sangat penting untuk masa depan kita.",
    speakerId: "spk-2",
    score: 90,
    reasons: ["Agreement moment", "Insightful conclusion", "Natural flow"],
    audioQuality: 96,
    emotionIntensity: 75,
    clarity: 97,
    energy: 80,
    selected: true,
    order: 5,
  },
  {
    id: "hl-6",
    start: 48.5,
    end: 55.3,
    text: "Nah, untuk para pendengar yang ingin belajar AI, ada banyak resource gratis yang tersedia online.",
    speakerId: "spk-1",
    score: 87,
    reasons: ["Call to action", "Helpful information"],
    audioQuality: 93,
    emotionIntensity: 70,
    clarity: 95,
    energy: 78,
    selected: false,
    order: 6,
  },
];

const speakers = [
  { id: "spk-1", name: "Host", color: "#a855f7" },
  { id: "spk-2", name: "Guest", color: "#3b82f6" },
];

const durationOptions = [
  { value: 30, label: "30 seconds" },
  { value: 60, label: "1 minute" },
  { value: 180, label: "3 minutes" },
  { value: 300, label: "5 minutes" },
  { value: 420, label: "7 minutes" },
  { value: 0, label: "Custom" },
];

export default function HighlightPage() {
  const [highlights, setHighlights] = useState(demoHighlights);
  const [targetDuration, setTargetDuration] = useState(180);
  const [customDuration, setCustomDuration] = useState(180);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationProgress, setCompilationProgress] = useState(0);
  const [showAnalysis, setShowAnalysis] = useState(true);
  const [sortBy, setSortBy] = useState<"score" | "time">("score");
  const [minScore, setMinScore] = useState(80);
  const [autoFade, setAutoFade] = useState(true);
  const [smartJunctions, setSmartJunctions] = useState(true);
  const [currentPreview, setCurrentPreview] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const selectedHighlights = highlights.filter((h) => h.selected);
  const totalSelectedDuration = selectedHighlights.reduce((acc, h) => acc + (h.end - h.start), 0);

  const handleToggleSelection = (id: string) => {
    setHighlights((prev) =>
      prev.map((h) => (h.id === id ? { ...h, selected: !h.selected } : h))
    );
  };

  const handleReorder = (id: string, direction: "up" | "down") => {
    setHighlights((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex((h) => h.id === id);
      if (index === -1) return prev;

      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= sorted.length) return prev;

      const temp = sorted[index].order;
      sorted[index].order = sorted[newIndex].order;
      sorted[newIndex].order = temp;

      return sorted;
    });
  };

  const handleReanalyze = async () => {
    setIsAnalyzing(true);
    toast.loading("AI is reanalyzing audio for best moments...");

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Randomize scores slightly to simulate new analysis
    setHighlights((prev) =>
      prev.map((h) => ({
        ...h,
        score: Math.min(100, Math.max(70, h.score + Math.round((Math.random() - 0.5) * 10))),
        audioQuality: Math.min(100, Math.max(70, h.audioQuality + Math.round((Math.random() - 0.5) * 5))),
        emotionIntensity: Math.min(100, Math.max(50, h.emotionIntensity + Math.round((Math.random() - 0.5) * 8))),
      }))
    );

    setIsAnalyzing(false);
    toast.dismiss();
    toast.success("AI analysis complete! New highlights found.");
  };

  const handleCompile = async () => {
    if (selectedHighlights.length === 0) {
      toast.error("Please select at least one highlight");
      return;
    }

    setIsCompiling(true);
    setCompilationProgress(0);

    // Simulate compilation progress
    const interval = setInterval(() => {
      setCompilationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);

    await new Promise((resolve) => setTimeout(resolve, 4000));

    clearInterval(interval);
    setCompilationProgress(100);
    setIsCompiling(false);
    toast.success("Compilation complete! Ready to export.");
  };

  const sortedHighlights = [...highlights]
    .filter((h) => h.score >= minScore)
    .sort((a, b) => {
      if (sortBy === "score") return b.score - a.score;
      return a.start - b.start;
    });

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-400";
    if (score >= 80) return "text-amber-400";
    return "text-red-400";
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return "bg-emerald-500/20 border-emerald-500/30";
    if (score >= 80) return "bg-amber-500/20 border-amber-500/30";
    return "bg-red-500/20 border-red-500/30";
  };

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
          <h1 className="text-3xl font-bold mb-2">AI Highlight Editor</h1>
          <p className="text-gray-400">AI-selected best moments. Edit, reorder, and compile.</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={handleReanalyze}
            isLoading={isAnalyzing}
          >
            <RefreshCw className="w-4 h-4" />
            Reanalyze
          </Button>
          <Link href="/dashboard/export">
            <Button variant="neon" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Highlight List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Controls */}
          <Card glass>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">Min Score:</span>
                  <Slider
                    value={[minScore]}
                    min={50}
                    max={100}
                    step={5}
                    onValueChange={(v) => setMinScore(v[0])}
                    className="w-32"
                  />
                  <span className="text-sm font-medium w-8">{minScore}</span>
                </div>

                <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="score">By Score</SelectItem>
                    <SelectItem value="time">By Time</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-2 ml-auto">
                  <Badge variant="neon" className="text-xs">
                    <Check className="w-3 h-3 mr-1" />
                    {selectedHighlights.length} selected
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    <Clock className="w-3 h-3 mr-1" />
                    {formatDuration(totalSelectedDuration)} / {formatDuration(targetDuration)}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Highlight Segments */}
          <div className="space-y-3">
            <AnimatePresence>
              {sortedHighlights.map((highlight, index) => {
                const speaker = speakers.find((s) => s.id === highlight.speakerId);
                const isPreviewing = currentPreview === highlight.id;

                return (
                  <motion.div
                    key={highlight.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card
                      className={`overflow-hidden transition-all duration-300 ${
                        highlight.selected
                          ? "border-neon-purple/50 shadow-lg shadow-neon-purple/10"
                          : "glass border-white/5"
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          {/* Selection Checkbox */}
                          <button
                            onClick={() => handleToggleSelection(highlight.id)}
                            className={`mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                              highlight.selected
                                ? "bg-neon-purple border-neon-purple"
                                : "border-white/20 hover:border-white/40"
                            }`}
                          >
                            {highlight.selected && <Check className="w-4 h-4 text-white" />}
                          </button>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <Badge
                                variant="outline"
                                className={`text-xs ${getScoreBg(highlight.score)}`}
                              >
                                <Star className="w-3 h-3 mr-1" />
                                <span className={getScoreColor(highlight.score)}>
                                  {highlight.score}/100
                                </span>
                              </Badge>

                              <Badge
                                variant="outline"
                                style={{ borderColor: speaker?.color, color: speaker?.color }}
                                className="text-xs"
                              >
                                {speaker?.name}
                              </Badge>

                              <Badge variant="outline" className="text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                {formatDuration(highlight.start)} - {formatDuration(highlight.end)}
                              </Badge>

                              <span className="text-xs text-gray-500">
                                ({formatDuration(highlight.end - highlight.start)})
                              </span>
                            </div>

                            <p className="text-sm text-gray-300 mb-3 leading-relaxed">
                              {highlight.text}
                            </p>

                            {/* AI Analysis */}
                            {showAnalysis && (
                              <div className="space-y-2">
                                <div className="flex flex-wrap gap-1">
                                  {highlight.reasons.map((reason) => (
                                    <Badge key={reason} variant="neon" className="text-xs">
                                      <Sparkles className="w-3 h-3 mr-1" />
                                      {reason}
                                    </Badge>
                                  ))}
                                </div>

                                <div className="grid grid-cols-4 gap-2">
                                  {[
                                    { label: "Quality", value: highlight.audioQuality, icon: Volume2 },
                                    { label: "Emotion", value: highlight.emotionIntensity, icon: Heart },
                                    { label: "Clarity", value: highlight.clarity, icon: Check },
                                    { label: "Energy", value: highlight.energy, icon: Zap },
                                  ].map((metric) => (
                                    <div key={metric.label} className="p-2 rounded-lg bg-white/5">
                                      <div className="flex items-center gap-1 mb-1">
                                        <metric.icon className="w-3 h-3 text-gray-500" />
                                        <span className="text-xs text-gray-500">{metric.label}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Progress value={metric.value} className="h-1 flex-1" variant="neon" />
                                        <span className="text-xs font-medium">{metric.value}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex flex-col gap-1">
                            <button
                              onClick={() => handleReorder(highlight.id, "up")}
                              className="p-1 rounded hover:bg-white/10 text-gray-400"
                              disabled={index === 0}
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReorder(highlight.id, "down")}
                              className="p-1 rounded hover:bg-white/10 text-gray-400"
                              disabled={index === sortedHighlights.length - 1}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setCurrentPreview(isPreviewing ? null : highlight.id)}
                              className="p-1 rounded hover:bg-white/10 text-gray-400"
                            >
                              {isPreviewing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-4">
          {/* Compilation Settings */}
          <Card glass>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Scissors className="w-5 h-5 text-neon-purple" />
                Compilation Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Target Duration</label>
                <Select
                  value={targetDuration.toString()}
                  onValueChange={(v) => {
                    const val = Number(v);
                    setTargetDuration(val);
                    if (val > 0) setCustomDuration(val);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durationOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value.toString()}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {targetDuration === 0 && (
                  <div className="mt-2">
                    <Slider
                      value={[customDuration]}
                      min={10}
                      max={600}
                      step={10}
                      onValueChange={(v) => {
                        setCustomDuration(v[0]);
                        setTargetDuration(v[0]);
                      }}
                    />
                    <p className="text-xs text-gray-500 mt-1 text-center">
                      {formatDuration(customDuration)}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">Smart Fade In/Out</span>
                  </div>
                  <Switch checked={autoFade} onCheckedChange={setAutoFade} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">Smart Junctions</span>
                  </div>
                  <Switch checked={smartJunctions} onCheckedChange={setSmartJunctions} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">Show Analysis</span>
                  </div>
                  <Switch checked={showAnalysis} onCheckedChange={setShowAnalysis} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Compilation Preview */}
          <Card glass>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Headphones className="w-5 h-5 text-neon-blue" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-gradient-to-br from-neon-purple/10 to-neon-blue/10 border border-neon-purple/20">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Selected Segments</span>
                  <Badge variant="neon">{selectedHighlights.length}</Badge>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-400">Total Duration</span>
                  <span className="text-sm font-medium">{formatDuration(totalSelectedDuration)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Target</span>
                  <span className="text-sm font-medium">{formatDuration(targetDuration)}</span>
                </div>

                {totalSelectedDuration > 0 && (
                  <div className="mt-3">
                    <Progress
                      value={Math.min(100, (totalSelectedDuration / targetDuration) * 100)}
                      variant="gradient"
                      className="h-2"
                    />
                    <p className="text-xs text-center mt-1 text-gray-500">
                      {Math.round((totalSelectedDuration / targetDuration) * 100)}% of target
                    </p>
                  </div>
                )}
              </div>

              {isCompiling ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center animate-pulse">
                      <Wand2 className="w-5 h-5 text-neon-purple" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">AI Compiling...</p>
                      <p className="text-xs text-gray-500">Merging segments with smart transitions</p>
                    </div>
                  </div>
                  <Progress value={compilationProgress} variant="gradient" className="h-2" />
                  <p className="text-xs text-center text-gray-500">
                    {Math.round(compilationProgress)}% complete
                  </p>
                </div>
              ) : (
                <Button
                  variant="neon"
                  className="w-full gap-2"
                  onClick={handleCompile}
                  disabled={selectedHighlights.length === 0}
                >
                  <Sparkles className="w-4 h-4" />
                  Compile Highlights
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}

              {compilationProgress === 100 && !isCompiling && (
                <Link href="/dashboard/export">
                  <Button variant="outline" className="w-full gap-2 mt-2">
                    <Download className="w-4 h-4" />
                    Proceed to Export
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* AI Stats */}
          <Card glass>
            <CardContent className="p-4">
              <h4 className="text-sm font-medium mb-3">AI Analysis Stats</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Avg Quality Score</span>
                  <span className="text-emerald-400">
                    {Math.round(highlights.reduce((acc, h) => acc + h.audioQuality, 0) / highlights.length)}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Avg Emotion</span>
                  <span className="text-neon-purple">
                    {Math.round(highlights.reduce((acc, h) => acc + h.emotionIntensity, 0) / highlights.length)}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Avg Clarity</span>
                  <span className="text-neon-blue">
                    {Math.round(highlights.reduce((acc, h) => acc + h.clarity, 0) / highlights.length)}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Avg Energy</span>
                  <span className="text-neon-cyan">
                    {Math.round(highlights.reduce((acc, h) => acc + h.energy, 0) / highlights.length)}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}