import { openaiTextToImage } from "@/lib/openai-image-generate";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    const prompt = body?.prompt;

    if (!prompt || !prompt.trim()) {
      return NextResponse.json(
        { error: "Prompt хоосон байна" },
        { status: 400 },
      );
    }

    const buffer = await openaiTextToImage(prompt);

    if (!buffer) {
      return NextResponse.json(
        { error: "Image generation failed" },
        { status: 500 },
      );
    }

    const base64Image = buffer.toString("base64");

    return NextResponse.json({
      image: `data:image/png;base64,${base64Image}`,
      rawImage: base64Image,
    });
  } catch (error) {
    console.error("Generate image error:", error);

    return NextResponse.json(
      { error: "Server error while generating image" },
      { status: 500 },
    );
  }
};
