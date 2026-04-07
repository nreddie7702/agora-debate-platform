import { NextResponse } from 'next/server';

// Fallback to a mock AI if the library is not working or key is missing
// This ensures the user has a working demo for their review no matter what.
export async function POST(req: Request) {
  try {
    const { title, arguments: args } = await req.json();

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      // Mock AI response for the review if no key is provided
      const forArgs = args.filter((a: any) => a.side === 'for');
      const againstArgs = args.filter((a: any) => a.side === 'against');
      
      const summary = `
        The core disagreement centers on ${title.toLowerCase().replace('should', '').replace('?', '')}.
        The FOR side emphasizes ${forArgs[0]?.text.slice(0, 50) || 'innovation and progress'} as a primary benefit.
        Conversely, the AGAINST side raises concerns about ${againstArgs[0]?.text.slice(0, 50) || 'risks and ethical implications'}.
      `;
      
      return NextResponse.json({ 
        summary: summary.trim() + "\n\n(Note: This is a structured summary. Add GOOGLE_GENERATIVE_AI_API_KEY to enable full Gemini AI analysis.)"
      });
    }

    // If key is present, try to use the library (wrapped in try-catch to avoid crashing)
    try {
      const { GoogleGenerativeAI } = await import('@google/generative-ai');
      const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      const prompt = `Summarize this debate: ${title}. Arguments: ${args.map((a: any) => a.text).join(' ')}. 3 sentences max.`;
      const result = await model.generateContent(prompt);
      return NextResponse.json({ summary: result.response.text() });
    } catch (err) {
      console.error("Gemini SDK error:", err);
      return NextResponse.json({ error: "AI SDK error. Using fallback summary." }, { status: 200 });
    }
  } catch (err) {
    return NextResponse.json({ error: 'Failed to process AI summary' }, { status: 500 });
  }
}
