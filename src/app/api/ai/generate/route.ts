import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, content, locale, role, company, additional_context } = body;

    const systemPrompts: Record<string, string> = {
      "optimize-description": `You are a professional resume optimizer. Improve the following job description.
Requirements:
- Start with strong action verbs
- Include quantifiable achievements (numbers, percentages)
- Highlight personal contributions
- ${locale === "zh" ? "Use Chinese, be concise and professional" : "Use English, be concise and professional"}
- Return ONLY the optimized text, no explanations.`,
      "generate-summary": `You are a professional resume advisor. Generate a powerful professional summary (2-4 sentences).
- Highlight core competencies and key achievements
- ${locale === "zh" ? "Use Chinese" : "Use English"}
- Return ONLY the summary text.`,
      translate: `Translate the following resume content to ${locale === "zh" ? "Chinese" : "English"}.
- Keep professional terminology accurate
- Preserve all numbers and links
- Return ONLY the translation.`,
      "improve-bullets": `Break down the following description into bullet points.
- Each bullet starts with a strong action verb
- Each bullet contains one quantifiable achievement
- ${locale === "zh" ? "Use Chinese, each line under 30 characters" : "Use English, each line concise"}
- Return bullet points, one per line, starting with -`,
    };

    const systemPrompt = systemPrompts[type];
    if (!systemPrompt) {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || "";

    return NextResponse.json({ result });
  } catch (error) {
    console.error("AI API error:", error);
    return NextResponse.json(
      { error: "AI 服务调用失败" },
      { status: 500 }
    );
  }
}
