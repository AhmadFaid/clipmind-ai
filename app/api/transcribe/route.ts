import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { audioId, options } = body;

    // Simulate transcription processing
    // In production, this would queue a job for Whisper/Deepgram processing

    return NextResponse.json({
      success: true,
      jobId: `transcribe-${Date.now()}`,
      audioId,
      status: "queued",
      message: "Transcription job queued",
      estimatedTime: "2-5 minutes",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Transcription failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const jobId = request.nextUrl.searchParams.get("jobId");

  // Simulate job status
  return NextResponse.json({
    jobId,
    status: "processing",
    progress: 45,
    segments: [],
    message: "Transcribing audio...",
  });
}