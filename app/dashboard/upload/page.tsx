"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import {
  Upload,
  X,
  FileAudio,
  Check,
  AlertCircle,
  Music,
  Mic,
  Film,
  Zap,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import toast from "react-hot-toast";
import { formatFileSize } from "@/lib/utils";
import Link from "next/link";

const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB chunks
const SUPPORTED_FORMATS = [".mp3", ".wav", ".m4a", ".flac", ".ogg", ".aac", ".mp4", ".webm"];

interface UploadFile {
  id: string;
  file: File;
  progress: number;
  status: "pending" | "uploading" | "processing" | "completed" | "error" | "paused";
  uploadedChunks: number;
  totalChunks: number;
  error?: string;
  transcriptionOptions: {
    language: string;
    speakerDiarization: boolean;
    noiseReduction: boolean;
    wordTimestamps: boolean;
    autoHighlights: boolean;
  };
}

export default function UploadPage() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const uploadRefs = useRef<Map<string, AbortController>>(new Map());

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadFile[] = acceptedFiles.map((file) => ({
      id: Math.random().toString(36).substring(7),
      file,
      progress: 0,
      status: "pending",
      uploadedChunks: 0,
      totalChunks: Math.ceil(file.size / CHUNK_SIZE),
      transcriptionOptions: {
        language: "auto",
        speakerDiarization: true,
        noiseReduction: true,
        wordTimestamps: true,
        autoHighlights: true,
      },
    }));

    setFiles((prev) => [...prev, ...newFiles]);
    toast.success(`${newFiles.length} file(s) added to queue`);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "audio/*": SUPPORTED_FORMATS,
      "video/*": [".mp4", ".webm"],
    },
    multiple: true,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
  });

  const simulateChunkUpload = async (fileItem: UploadFile) => {
    const controller = new AbortController();
    uploadRefs.current.set(fileItem.id, controller);

    setFiles((prev) =>
      prev.map((f) => (f.id === fileItem.id ? { ...f, status: "uploading" } : f))
    );

    const totalChunks = fileItem.totalChunks;

    for (let i = 0; i < totalChunks; i++) {
      if (controller.signal.aborted) {
        setFiles((prev) =>
          prev.map((f) => (f.id === fileItem.id ? { ...f, status: "paused" } : f))
        );
        return;
      }

      // Simulate chunk upload delay
      await new Promise((resolve) => setTimeout(resolve, 200 + Math.random() * 300));

      const progress = Math.round(((i + 1) / totalChunks) * 100);
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileItem.id
            ? { ...f, progress, uploadedChunks: i + 1, status: "uploading" }
            : f
        )
      );
    }

    // Simulate processing
    setFiles((prev) =>
      prev.map((f) => (f.id === fileItem.id ? { ...f, status: "processing", progress: 100 } : f))
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setFiles((prev) =>
      prev.map((f) => (f.id === fileItem.id ? { ...f, status: "completed" } : f))
    );

    toast.success(`${fileItem.file.name} uploaded successfully!`);
    uploadRefs.current.delete(fileItem.id);
  };

  const startUpload = (fileId: string) => {
    const fileItem = files.find((f) => f.id === fileId);
    if (fileItem) {
      simulateChunkUpload(fileItem);
    }
  };

  const pauseUpload = (fileId: string) => {
    const controller = uploadRefs.current.get(fileId);
    if (controller) {
      controller.abort();
      uploadRefs.current.delete(fileId);
    }
  };

  const resumeUpload = (fileId: string) => {
    const fileItem = files.find((f) => f.id === fileId);
    if (fileItem) {
      simulateChunkUpload(fileItem);
    }
  };

  const removeFile = (fileId: string) => {
    pauseUpload(fileId);
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const updateOption = (fileId: string, option: string, value: any) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === fileId
          ? { ...f, transcriptionOptions: { ...f.transcriptionOptions, [option]: value } }
          : f
      )
    );
  };

  const startAllUploads = () => {
    files.filter((f) => f.status === "pending").forEach((f) => startUpload(f.id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">Upload Audio</h1>
        <p className="text-gray-400">
          Upload unlimited audio files. Resumable chunk upload ensures reliability.
        </p>
      </motion.div>

      {/* Drop Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
            isDragActive || isDragging
              ? "border-neon-purple bg-neon-purple/10"
              : "border-white/20 hover:border-white/40 hover:bg-white/5"
          }`}
        >
          <input {...getInputProps()} />
          <motion.div
            animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center mx-auto mb-4">
              <Upload className="w-10 h-10 text-neon-purple" />
            </div>
          </motion.div>
          <p className="text-lg font-medium mb-2">
            {isDragActive ? "Drop files here..." : "Drag & drop audio files"}
          </p>
          <p className="text-sm text-gray-400 mb-4">
            or click to browse. Supports MP3, WAV, M4A, FLAC, OGG, AAC, MP4
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <Music className="w-4 h-4" />
            <span>Unlimited size</span>
            <span className="mx-2">•</span>
            <Mic className="w-4 h-4" />
            <span>Any duration</span>
            <span className="mx-2">•</span>
            <Film className="w-4 h-4" />
            <span>Chunk upload</span>
          </div>
        </div>
      </motion.div>

      {/* File Queue */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Upload Queue ({files.length})</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={startAllUploads}>
                  <Zap className="w-4 h-4 mr-2" />
                  Start All
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {files.map((fileItem) => (
                <motion.div
                  key={fileItem.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Card glass className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-neon-purple/20 flex items-center justify-center flex-shrink-0">
                          <FileAudio className="w-6 h-6 text-neon-purple" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-medium truncate">{fileItem.file.name}</p>
                              <p className="text-xs text-gray-500">
                                {formatFileSize(fileItem.file.size)} • {fileItem.totalChunks} chunks
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              {fileItem.status === "uploading" && (
                                <button
                                  onClick={() => pauseUpload(fileItem.id)}
                                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                                >
                                  <Pause className="w-4 h-4" />
                                </button>
                              )}
                              {fileItem.status === "paused" && (
                                <button
                                  onClick={() => resumeUpload(fileItem.id)}
                                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                                >
                                  <Play className="w-4 h-4" />
                                </button>
                              )}
                              {fileItem.status === "error" && (
                                <button
                                  onClick={() => resumeUpload(fileItem.id)}
                                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                                >
                                  <RotateCcw className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                onClick={() => removeFile(fileItem.id)}
                                className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Progress */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-gray-400">
                                {fileItem.status === "uploading" && `Chunk ${fileItem.uploadedChunks}/${fileItem.totalChunks}`}
                                {fileItem.status === "processing" && "AI Processing..."}
                                {fileItem.status === "completed" && "Ready for transcription"}
                                {fileItem.status === "pending" && "Waiting to start"}
                                {fileItem.status === "paused" && "Paused"}
                                {fileItem.status === "error" && fileItem.error}
                              </span>
                              <span className="font-medium">
                                {fileItem.status === "completed" ? (
                                  <Check className="w-4 h-4 text-emerald-400" />
                                ) : (
                                  `${fileItem.progress}%`
                                )}
                              </span>
                            </div>
                            <Progress
                              value={fileItem.progress}
                              variant={fileItem.status === "completed" ? "default" : "gradient"}
                              className="h-2"
                            />
                          </div>

                          {/* Options */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-lg bg-white/5">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-400">Speaker ID</span>
                                    <Switch
                                      checked={fileItem.transcriptionOptions.speakerDiarization}
                                      onCheckedChange={(v) => updateOption(fileItem.id, "speakerDiarization", v)}
                                    />
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Automatically identify different speakers</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-400">Noise Reduction</span>
                                    <Switch
                                      checked={fileItem.transcriptionOptions.noiseReduction}
                                      onCheckedChange={(v) => updateOption(fileItem.id, "noiseReduction", v)}
                                    />
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Remove background noise and enhance voice</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-400">Word Timestamps</span>
                                    <Switch
                                      checked={fileItem.transcriptionOptions.wordTimestamps}
                                      onCheckedChange={(v) => updateOption(fileItem.id, "wordTimestamps", v)}
                                    />
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Timestamp for each individual word</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-400">Auto Highlights</span>
                                    <Switch
                                      checked={fileItem.transcriptionOptions.autoHighlights}
                                      onCheckedChange={(v) => updateOption(fileItem.id, "autoHighlights", v)}
                                    />
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Automatically find best moments after transcription</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>

                          {/* Actions */}
                          {fileItem.status === "completed" && (
                            <div className="flex gap-2 mt-4">
                              <Link href="/dashboard/transcript" className="flex-1">
                                <Button variant="neon" size="sm" className="w-full gap-2">
                                  <Sparkles className="w-4 h-4" />
                                  Start Transcription
                                  <ArrowRight className="w-4 h-4" />
                                </Button>
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}