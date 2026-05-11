"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Sparkles,
  Clock,
  TrendingUp,
  Activity,
  Mic,
  Headphones,
  ArrowUpRight,
  Zap,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { useStore } from "@/lib/store";

const stats = [
  { name: "Total Uploads", value: "24", change: "+12%", icon: Upload, color: "text-neon-purple" },
  { name: "Hours Processed", value: "156", change: "+28%", icon: Clock, color: "text-neon-blue" },
  { name: "Highlights Found", value: "892", change: "+45%", icon: Sparkles, color: "text-neon-cyan" },
  { name: "Accuracy Rate", value: "98.5%", change: "+2%", icon: Activity, color: "text-emerald-400" },
];

const recentActivity = [
  { id: 1, type: "upload", title: "Podcast_Episode_45.mp3", time: "2 min ago", status: "completed", size: "45 MB" },
  { id: 2, type: "transcription", title: "Interview_John_Doe.wav", time: "15 min ago", status: "processing", progress: 67 },
  { id: 3, type: "highlight", title: "Live_Stream_Highlights", time: "1 hour ago", status: "completed", highlights: 12 },
  { id: 4, type: "export", title: "Compilation_Final.mp3", time: "2 hours ago", status: "completed", format: "MP3" },
];

export default function DashboardPage() {
  const { user } = useStore();
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              {greeting}, {user?.name?.split(" ")[0] || "Creator"}!
            </h1>
            <p className="text-gray-400 mt-1">
              Here&apos;s what&apos;s happening with your audio content
            </p>
          </div>
          <Link href="/dashboard/upload">
            <Button variant="neon" className="gap-2">
              <Upload className="w-4 h-4" />
              New Upload
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card glass className="hover:border-neon-purple/30 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  <Badge variant="outline" className="text-xs">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.name}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card glass className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Activity</CardTitle>
              <Link href="/dashboard/transcript">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.type === "upload" ? "bg-neon-purple/20" :
                    activity.type === "transcription" ? "bg-neon-blue/20" :
                    activity.type === "highlight" ? "bg-neon-cyan/20" :
                    "bg-emerald-500/20"
                  }`}>
                    {activity.type === "upload" && <Upload className="w-5 h-5 text-neon-purple" />}
                    {activity.type === "transcription" && <FileText className="w-5 h-5 text-neon-blue" />}
                    {activity.type === "highlight" && <Sparkles className="w-5 h-5 text-neon-cyan" />}
                    {activity.type === "export" && <Zap className="w-5 h-5 text-emerald-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                  <div className="text-right">
                    {activity.status === "processing" ? (
                      <div className="w-24">
                        <Progress value={activity.progress} variant="neon" className="h-1.5" />
                        <p className="text-xs text-gray-500 mt-1">{activity.progress}%</p>
                      </div>
                    ) : (
                      <Badge variant={activity.status === "completed" ? "success" : "default"} className="text-xs">
                        {activity.status}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card glass className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/dashboard/upload">
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3">
                  <div className="w-8 h-8 rounded-lg bg-neon-purple/20 flex items-center justify-center">
                    <Upload className="w-4 h-4 text-neon-purple" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium">Upload Audio</p>
                    <p className="text-xs text-gray-500">Support all formats</p>
                  </div>
                </Button>
              </Link>

              <Link href="/dashboard/highlight">
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3">
                  <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-neon-cyan" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium">AI Highlights</p>
                    <p className="text-xs text-gray-500">Find best moments</p>
                  </div>
                </Button>
              </Link>

              <Link href="/dashboard/export">
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium">Export Results</p>
                    <p className="text-xs text-gray-500">Multiple formats</p>
                  </div>
                </Button>
              </Link>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 border border-neon-purple/20">
                  <Mic className="w-5 h-5 text-neon-purple" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Pro Plan</p>
                    <p className="text-xs text-gray-400">Unlimited processing</p>
                  </div>
                  <Badge variant="neon" className="text-xs">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Processing Queue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card glass>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Processing Queue</CardTitle>
              <p className="text-sm text-gray-400">Real-time AI processing status</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-gray-400">2 active jobs</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5">
                <div className="w-12 h-12 rounded-xl bg-neon-purple/20 flex items-center justify-center animate-pulse">
                  <Headphones className="w-6 h-6 text-neon-purple" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">AI Transcription</p>
                    <Badge variant="neon">Processing</Badge>
                  </div>
                  <Progress value={67} variant="gradient" className="h-2" />
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                    <span>Interview_Audio_2024.mp3</span>
                    <span>67% • Est. 2 min remaining</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5">
                <div className="w-12 h-12 rounded-xl bg-neon-cyan/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-neon-cyan" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">Highlight Analysis</p>
                    <Badge variant="warning">Queued</Badge>
                  </div>
                  <Progress value={0} variant="gradient" className="h-2" />
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                    <span>Podcast_Episode_45.mp3</span>
                    <span>Waiting for transcription...</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}