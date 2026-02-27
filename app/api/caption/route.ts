import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { image, prompt } = await req.json();

    if (!image) {
      return NextResponse.json({ error: "Зураг олдсонгүй" }, { status: 400 });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // 🔥 vision дэмждэг model
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt || "Explain this picture.",
            },
            {
              type: "image_url",
              image_url: {
                url: image, // base64 эсвэл public URL
              },
            },
          ],
        },
      ],
      max_tokens: 500,
    });

    const caption =
      response.choices[0]?.message?.content || "Тайлбар олдсонгүй";

    return NextResponse.json({ caption });
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json(
      { error: error.message || "Дотоод алдаа гарлаа" },
      { status: 500 },
    );
  }
}
