export type AIContext = {
  type: "optimize-description" | "generate-summary" | "translate" | "improve-bullets";
  content: string;
  locale: "zh" | "en";
  role?: string;
  company?: string;
  additional_context?: string;
};

export async function callAI(context: AIContext): Promise<string> {
  const response = await fetch("/api/ai/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(context),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "AI 服务调用失败");
  }

  const data = await response.json();
  return data.result;
}
