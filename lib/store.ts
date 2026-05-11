import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, AudioFile, Transcript, Highlight, ProcessingJob } from "@/types";

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  currentAudio: AudioFile | null;
  currentTranscript: Transcript | null;
  currentHighlight: Highlight | null;
  jobs: ProcessingJob[];
  sidebarOpen: boolean;

  setUser: (user: User | null) => void;
  setCurrentAudio: (audio: AudioFile | null) => void;
  setCurrentTranscript: (transcript: Transcript | null) => void;
  setCurrentHighlight: (highlight: Highlight | null) => void;
  addJob: (job: ProcessingJob) => void;
  updateJob: (jobId: string, updates: Partial<ProcessingJob>) => void;
  toggleSidebar: () => void;
  logout: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      currentAudio: null,
      currentTranscript: null,
      currentHighlight: null,
      jobs: [],
      sidebarOpen: true,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setCurrentAudio: (audio) => set({ currentAudio: audio }),
      setCurrentTranscript: (transcript) => set({ currentTranscript: transcript }),
      setCurrentHighlight: (highlight) => set({ currentHighlight: highlight }),
      addJob: (job) => set((state) => ({ jobs: [...state.jobs, job] })),
      updateJob: (jobId, updates) =>
        set((state) => ({
          jobs: state.jobs.map((j) => (j.id === jobId ? { ...j, ...updates } : j)),
        })),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          currentAudio: null,
          currentTranscript: null,
          currentHighlight: null,
        }),
    }),
    {
      name: "clipmind-storage",
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);