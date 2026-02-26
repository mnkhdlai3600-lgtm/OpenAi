import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  const { message } = await req.json();

  const res = await client.responses.create({
    model: "gpt-4.1-mini",
    input: message,
  });

  return Response.json({
    text: res.output_text,
  });
}
