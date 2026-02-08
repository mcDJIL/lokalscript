import { NextResponse } from "next/server";
import OpenAI from 'openai';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Initialize OpenAI client with SumoPod AI
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://ai.sumopod.com/v1'
    });

    const systemInstruction = `
      Kamu adalah AI Assistant Budaya Indonesia.
      Fokus pada budaya Indonesia.
      Jika ditanya hal di luar budaya Indonesia, arahkan kembali.
    `;

    // Format messages untuk OpenAI API
    const formattedMessages = [
      { role: 'system', content: systemInstruction },
      ...messages.map((msg: { role: string; content: string }) => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      }))
    ];

    const response = await openai.chat.completions.create({
      model: 'gemini/gemini-2.5-flash-lite',
      messages: formattedMessages,
      max_tokens: 2000,
      temperature: 0.7
    });

    const reply = response.choices[0]?.message?.content || "Maaf, tidak ada respons.";

    return NextResponse.json({
      candidates: [
        {
          content: {
            parts: [{ text: reply }],
          },
        },
      ],
    });
  } catch (error) {
    console.error("SERVER ERROR:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        detail: String(error),
      },
      { status: 500 }
    );
  }
}
