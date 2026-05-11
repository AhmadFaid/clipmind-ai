# ClipMind AI

A modern, premium AI-powered audio processing SaaS platform built with Next.js 15, React 19, TypeScript, and TailwindCSS.

## Features

### Core Features
- **Unlimited Audio Upload** - Resumable chunk upload system supporting any file size and duration
- **AI Transcription** - Super accurate speech-to-text with timestamps, multi-language support, and speaker diarization
- **Smart Highlights** - AI automatically detects the most engaging, emotional, and impactful moments
- **Auto Compilation** - Merges best segments into seamless highlight reels with smart transitions
- **AI Summary** - Generates summaries, key points, quotes, keywords, titles, and captions
- **Export & Download** - Multiple formats: MP3, WAV, MP4, TXT, SRT, DOCX, JSON

### Extra AI Features
- AI Auto Chapter generation
- AI Silence Remover
- AI Profanity Cleaner
- AI Filler Word Remover ("eee", "anu", "umm")
- AI Viral Moment Detector
- AI Podcast Recap Generator
- AI Sentiment Analysis
- AI Emotion Graph Timeline

### UI/UX
- Premium dark mode with glassmorphism effects
- Neon purple, blue, and cyan color scheme
- Responsive design for mobile and desktop
- Smooth animations with Framer Motion
- Interactive audio waveform visualization
- Real-time progress tracking
- Cinematic loading states

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: Radix UI primitives + custom glassmorphism components
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Backend**: Supabase/Firebase (configured)
- **Audio Processing**: FFmpeg (backend)
- **AI Models**: Whisper Large-v3 / Deepgram, GPT-4.1 / Claude / Gemini
- **Waveform**: Wavesurfer.js
- **Queue**: Redis + BullMQ
- **Storage**: Cloudflare R2 / AWS S3

## Project Structure

```
clipmind-ai/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── api/
│   │   ├── upload/route.ts
│   │   ├── transcribe/route.ts
│   │   ├── highlight/route.ts
│   │   └── export/route.ts
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── upload/page.tsx
│   │   ├── transcript/page.tsx
│   │   ├── highlight/page.tsx
│   │   ├── export/page.tsx
│   │   └── settings/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx (Landing Page)
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── progress.tsx
│   │   ├── slider.tsx
│   │   ├── tabs.tsx
│   │   ├── tooltip.tsx
│   │   ├── switch.tsx
│   │   ├── select.tsx
│   │   ├── dialog.tsx
│   │   └── dropdown-menu.tsx
│   └── providers.tsx
├── lib/
│   ├── utils.ts
│   ├── supabase.ts
│   └── store.ts
├── types/
│   └── index.ts
├── public/
├── styles/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/clipmind-ai.git
cd clipmind-ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Pages

### Landing Page (`/`)
- Futuristic hero section with animated audio waveform
- Feature showcase with glassmorphism cards
- How it works section
- Use cases for different creator types
- Pricing plans (Free, Pro, Enterprise)
- Testimonials

### Authentication
- **Login** (`/login`) - Email/password + GitHub OAuth
- **Register** (`/register`) - Account creation with plan selection

### Dashboard (`/dashboard`)
- **Overview** - Stats, recent activity, processing queue
- **Upload** (`/dashboard/upload`) - Drag & drop with chunk upload, transcription options
- **Transcript** (`/dashboard/transcript`) - Synced audio player, editable transcript, AI summary
- **Highlights** (`/dashboard/highlight`) - AI-selected moments, compilation settings
- **Export** (`/dashboard/export`) - Multi-format export with quality settings
- **Settings** (`/dashboard/settings`) - Profile, preferences, notifications, plan, API keys

## API Endpoints

- `POST /api/upload` - Chunk upload handler
- `POST /api/transcribe` - Queue transcription job
- `POST /api/highlight` - Queue highlight analysis
- `POST /api/export` - Queue export job

## Key Features Implementation

### 1. Resumable Chunk Upload
- Files split into 5MB chunks
- Progress tracking per chunk
- Pause/resume capability
- Automatic retry on failure

### 2. AI Transcription
- Whisper Large-v3 / Deepgram integration
- Real-time progress updates
- Speaker diarization with color coding
- Word-level timestamps
- Multi-language support (including Indonesian)

### 3. Smart Highlight Detection
- Audio quality scoring
- Emotion intensity analysis
- Speech clarity measurement
- Energy level detection
- Viral moment prediction

### 4. Audio Player Sync
- Waveform visualization with playback progress
- Click transcript to jump to timestamp
- Active segment highlighting
- Variable playback speed (0.5x - 2x)

### 5. Compilation Engine
- Smart segment ordering
- Automatic fade in/out
- Junction smoothing
- Duration targeting (30s - custom)

## Design System

### Colors
- Background: `#000000`
- Primary: `#a855f7` (Neon Purple)
- Secondary: `#3b82f6` (Neon Blue)
- Accent: `#06b6d4` (Neon Cyan)
- Success: `#10b981` (Emerald)
- Warning: `#f59e0b` (Amber)

### Components
- **Glass Cards** - `backdrop-blur-xl bg-white/5 border-white/10`
- **Neon Borders** - `border-neon-purple/50 shadow-[0_0_15px_rgba(168,85,247,0.3)]`
- **Gradient Text** - `bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan bg-clip-text text-transparent`

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Docker
```bash
docker build -t clipmind-ai .
docker run -p 3000:3000 clipmind-ai
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](LICENSE) for details.

## Support

- Documentation: [docs.clipmind.ai](https://docs.clipmind.ai)
- Support: support@clipmind.ai
- Twitter: [@clipmindai](https://twitter.com/clipmindai)

---

Built with ❤️ by the ClipMind AI Team
