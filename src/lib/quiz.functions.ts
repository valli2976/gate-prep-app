import { createServerFn } from "@tanstack/react-start";
import { GATE_DATA, pickOffline, type BranchId, type QuizQuestion } from "@/data/gate";

type QuizInput = {
  branch: BranchId;
  subjectId: string;
  difficulty: "Easy" | "GATE Level" | "Hard";
};

function isQuiz(value: unknown): value is QuizQuestion[] {
  if (!Array.isArray(value) || value.length < 1) return false;
  return value.every((item) => {
    if (!item || typeof item !== "object") return false;
    const q = item as QuizQuestion;
    return (
      typeof q.prompt === "string" &&
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.every((o) => typeof o === "string") &&
      q.answer >= 0 &&
      q.answer <= 3 &&
      typeof q.explanation === "string"
    );
  });
}

export const generateQuiz = createServerFn({ method: "POST" })
  .validator((input: QuizInput) => {
    const branch = GATE_DATA[input.branch];
    if (!branch) throw new Error("Unknown branch");
    const subject = branch.subjects.find((s) => s.id === input.subjectId);
    if (!subject) throw new Error("Unknown subject");
    if (!["Easy", "GATE Level", "Hard"].includes(input.difficulty)) {
      throw new Error("Unknown difficulty");
    }
    return { branch: input.branch, subjectId: input.subjectId, difficulty: input.difficulty, subjectName: subject.name };
  })
  .handler(async ({ data }) => {
    const fallback = () => ({
      source: "bank" as const,
      questions: pickOffline(data.subjectId, 5).map((q, i) => ({
        ...q,
        id: `${data.subjectId}-${i}`,
      })),
    });

    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return fallback();

    const topics = GATE_DATA[data.branch].subjects
      .find((s) => s.id === data.subjectId)!
      .topics.map((t) => t.name)
      .join("; ");

    const prompt = `Write 5 original multiple-choice questions for the GATE exam, paper ${data.branch}, subject "${data.subjectName}", difficulty ${data.difficulty}.
Cover these topics: ${topics}.
Return ONLY JSON: an array of 5 objects with keys prompt (string), options (array of exactly 4 strings), answer (integer 0-3), explanation (2-4 sentences with the reasoning).
No markdown. Numerical questions should show the short calculation in the explanation. Do not copy famous copyrighted items verbatim.`;

    try {
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: 0.4,
          max_tokens: 1800,
          messages: [
            {
              role: "system",
              content: "You write rigorous GATE-style MCQs and reply with raw JSON only.",
            },
            { role: "user", content: prompt },
          ],
        }),
      });
      if (!res.ok) return fallback();
      const body = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = body.choices?.[0]?.message?.content ?? "";
      const start = text.indexOf("[");
      const end = text.lastIndexOf("]");
      if (start < 0 || end < start) return fallback();
      const parsed: unknown = JSON.parse(text.slice(start, end + 1));
      if (!isQuiz(parsed)) return fallback();
      return {
        source: "grok" as const,
        questions: parsed.slice(0, 5).map((item, i) => ({
          ...item,
          id: `gen-${data.subjectId}-${i}`,
        })),
      };
    } catch {
      return fallback();
    }
  });
