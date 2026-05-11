import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const chunkIndex = formData.get("chunkIndex") as string;
    const totalChunks = formData.get("totalChunks") as string;
    const uploadId = formData.get("uploadId") as string;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Simulate chunk processing
    await new Promise((resolve) => setTimeout(resolve, 100));

    const isLastChunk = parseInt(chunkIndex) === parseInt(totalChunks) - 1;

    return NextResponse.json({
      success: true,
      uploadId,
      chunkIndex: parseInt(chunkIndex),
      totalChunks: parseInt(totalChunks),
      isComplete: isLastChunk,
      message: isLastChunk ? "Upload complete" : "Chunk received",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Upload failed", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const uploadId = request.nextUrl.searchParams.get("uploadId");

  return NextResponse.json({
    uploadId,
    status: "processing",
    progress: 67,
    message: "Processing audio...",
  });
}