"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  FileText,
  FileAudio,
  Film,
  Subtitles,
  Check,
  Copy,
  Sparkles,
  Wand2,
  Settings,
  ChevronDown,
  Music,
  Type,
  Clock,
  Languages,
  Zap,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import toast from "react-hot-toast";

const exportOptions = [
  {
    category: "Transcript",
    icon: FileText,
    color: "text-neon-purple",
    bgColor: "bg-neon-purple/20",
    formats: [
      { id: "txt", name: "Plain Text (.txt)", description: "Simple text format", available: true },
      { id: "srt", name: "Subtitles (.srt)", description: "With timestamps", available: true },
      { id: "vtt", name: "WebVTT (.vtt)", description: "Web video text tracks", available: true },
      { id: "docx", name: "Word Document (.docx)", description: "Formatted document", available: true },
      { id: "json", name: "JSON (.json)", description: "Structured data", available: true },
    ],
  },
  {
    category: "Audio",
    icon: FileAudio,
    color: "text-neon-blue",
    bgColor: "bg-neon-blue/20",
    formats: [
      { id: "mp3", name: "MP3 Audio", description: "Compressed audio", available: true },
      { id: "wav", name: "WAV Audio", description: "Uncompressed audio", available: true },
      { id: "m4a", name: "M4A Audio", description: "Apple format", available: true },
      { id: "flac", name: "FLAC Audio", description: "Lossless compression", available: true },
    ],
  },
  {
    category: "Video",
    icon: Film,
    color: "text-neon-cyan",
    bgColor: "bg-neon-cyan/20",
    formats: [
      { id: "mp4", name: "MP4 Video", description: "With subtitles burned in", available: true },
      { id: "webm", name: "WebM Video", description: "Web optimized", available: true },
      { id: "mov", name: "MOV Video", description: "Apple format", available: true },
    ],
  },
  {
    category: "Subtitles",
    icon: Subtitles,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/20",
    formats: [
      { id: "srt-only", name: "SRT Subtitles", description: "Separate subtitle file", available: true },
      { id: "ass", name: "ASS Subtitles", description: "Advanced styling", available: true },
      { id: "ssa", name: "SSA Subtitles", description: "SubStation Alpha", available: true },
    ],
  },
];

export default function ExportPage() {
  const [selectedFormats, setSelectedFormats] = useState<string[]>(["txt", "mp3"]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [quality, setQuality] = useState("high");
  const [includeSubtitles, setIncludeSubtitles] = useState(true);
  const [burnSubtitles, setBurnSubtitles] = useState(false);
  const [language, setLanguage] = useState("id");
  const [copied, setCopied] = useState(false);

  const toggleFormat = (formatId: string) => {
    setSelectedFormats((prev) =>
      prev.includes(formatId)
        ? prev.filter((f) => f !== formatId)
        : [...prev, formatId]
    );
  };

  const handleExport = async () => {
    if (selectedFormats.length === 0) {
      toast.error("Please select at least one format");
      return;
    }

    setIsExporting(true);
    setExportProgress(0);

    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 20;
      });
    }, 400);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    clearInterval(interval);
    setExportProgress(100);
    setIsExporting(false);
    toast.success(`Exported ${selectedFormats.length} file(s) successfully!`);
  };

  const handleCopyTranscript = () => {
    navigator.clipboard.writeText("Demo transcript content for copying...");
    setCopied(true);
    toast.success("Transcript copied!");
    setTimeout(() => setCopied(false), 2000);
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
          <h1 className="text-3xl font-bold mb-2">Export & Download</h1>
          <p className="text-gray-400">Export your transcripts, highlights, and compilations</p>
        </div>
        <Badge variant="neon" className="text-xs">
          <Sparkles className="w-3 h-3 mr-1" />
          Pro Feature
        </Badge>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Export Formats */}
        <div className="lg:col-span-2 space-y-4">
          {exportOptions.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <Card glass>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg ${category.bgColor} flex items-center justify-center`}>
                      <category.icon className={`w-5 h-5 ${category.color}`} />
                    </div>
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.formats.map((format) => {
                      const isSelected = selectedFormats.includes(format.id);
                      return (
                        <button
                          key={format.id}
                          onClick={() => toggleFormat(format.id)}
                          className={`p-3 rounded-lg border transition-all duration-200 text-left ${
                            isSelected
                              ? "border-neon-purple/50 bg-neon-purple/10 shadow-lg shadow-neon-purple/10"
                              : "border-white/10 hover:border-white/20 hover:bg-white/5"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                isSelected
                                  ? "bg-neon-purple border-neon-purple"
                                  : "border-white/20"
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{format.name}</p>
                              <p className="text-xs text-gray-500">{format.description}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Sidebar Options */}
        <div className="space-y-4">
          {/* Export Settings */}
          <Card glass>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="w-5 h-5 text-neon-purple" />
                Export Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Audio Quality</label>
                <Select value={quality} onValueChange={setQuality}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High (320kbps)</SelectItem>
                    <SelectItem value="medium">Medium (192kbps)</SelectItem>
                    <SelectItem value="low">Low (128kbps)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Subtitles className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">Include Subtitles</span>
                  </div>
                  <Switch checked={includeSubtitles} onCheckedChange={setIncludeSubtitles} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Type className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">Burn Subtitles</span>
                  </div>
                  <Switch checked={burnSubtitles} onCheckedChange={setBurnSubtitles} />
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <label className="text-sm text-gray-400 mb-2 block">Subtitle Language</label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="id">Bahasa Indonesia</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="auto">Auto-detect</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Selected Summary */}
          <Card glass>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-400" />
                Selected ({selectedFormats.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {selectedFormats.map((formatId) => {
                  const format = exportOptions
                    .flatMap((c) => c.formats)
                    .find((f) => f.id === formatId);
                  return format ? (
                    <div
                      key={formatId}
                      className="flex items-center justify-between p-2 rounded-lg bg-white/5"
                    >
                      <span className="text-sm">{format.name}</span>
                      <button
                        onClick={() => toggleFormat(formatId)}
                        className="p-1 rounded hover:bg-red-500/10 text-gray-400 hover:text-red-400"
                      >
                        <ChevronDown className="w-4 h-4 rotate-45" />
                      </button>
                    </div>
                  ) : null;
                })}
              </div>
            </CardContent>
          </Card>

          {/* Export Action */}
          <Card glass>
            <CardContent className="p-4 space-y-4">
              {isExporting ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center animate-pulse">
                      <Wand2 className="w-5 h-5 text-neon-purple" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Exporting...</p>
                      <p className="text-xs text-gray-500">Processing files</p>
                    </div>
                  </div>
                  <Progress value={exportProgress} variant="gradient" className="h-2" />
                  <p className="text-xs text-center text-gray-500">
                    {Math.round(exportProgress)}% complete
                  </p>
                </div>
              ) : (
                <Button
                  variant="neon"
                  className="w-full gap-2"
                  onClick={handleExport}
                  disabled={selectedFormats.length === 0}
                >
                  <Download className="w-4 h-4" />
                  Export {selectedFormats.length} File{selectedFormats.length !== 1 ? "s" : ""}
                </Button>
              )}

              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={handleCopyTranscript}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy Transcript"}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card glass>
            <CardContent className="p-4">
              <h4 className="text-sm font-medium mb-3">Export Info</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Duration</span>
                  <span>45:32</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Segments</span>
                  <span>42</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Speakers</span>
                  <span>3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Language</span>
                  <span className="flex items-center gap-1">
                    <Languages className="w-3 h-3" />
                    Indonesia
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