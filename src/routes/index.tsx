import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Clock3,
  Layers,
  Moon,
  Sparkles,
  SunMedium,
} from "lucide-react";
import {
  BRANCHES,
  EXAM_ISO,
  FLASHCARDS,
  GATE_DATA,
  STATUS_LABEL,
  STATUS_ORDER,
  progressKey,
  subjectWeight,
  type BranchId,
  type QuizQuestion,
  type TopicStatus,
} from "@/data/gate";
import { generateQuiz } from "@/lib/quiz.functions";

export const Route = createFileRoute("/")({ component: Home });

const STORE_KEY = "gate-desk-progress-v1";
const THEME_KEY = "gate-desk-theme";
const BRANCH_KEY = "gate-desk-branch";

type View = "overview" | "syllabus" | "quiz" | "cards";

function loadProgress(): Record<string, TopicStatus> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, TopicStatus>) : {};
  } catch {
    return {};
  }
}

function Home() {
  const [branch, setBranch] = useState<BranchId>("CS");
  const [view, setView] = useState<View>("overview");
  const [progress, setProgress] = useState<Record<string, TopicStatus>>({});
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedBranch = localStorage.getItem(BRANCH_KEY);
    if (savedBranch === "CS" || savedBranch === "DA" || savedBranch === "EEE") {
      setBranch(savedBranch);
    }
    setProgress(loadProgress());
    const theme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = theme ? theme === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    setReady(true);
  }, []);

  function chooseBranch(next: BranchId) {
    setBranch(next);
    localStorage.setItem(BRANCH_KEY, next);
    setView("overview");
  }

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(THEME_KEY, next ? "dark" : "light");
  }

  function cycleTopic(key: string) {
    setProgress((prev) => {
      const current = prev[key] ?? "not_started";
      const idx = STATUS_ORDER.indexOf(current);
      const next = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
      const updated = { ...prev, [key]: next };
      localStorage.setItem(STORE_KEY, JSON.stringify(updated));
      return updated;
    });
  }

  const data = GATE_DATA[branch];

  const stats = useMemo(() => {
    return data.subjects.map((subject) => {
      const score = subject.topics.reduce((sum, topic) => {
        const status = progress[progressKey(branch, subject.id, topic.id)] ?? "not_started";
        return sum + subjectWeight(status);
      }, 0);
      const pct = Math.round((score / subject.topics.length) * 100);
      return { subject, pct };
    });
  }, [data, progress, branch]);

  const overall = Math.round(
    stats.reduce((sum, row) => sum + row.pct, 0) / Math.max(stats.length, 1),
  );

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                GATE 2027 desk
              </p>
              <h1 className="font-display text-2xl leading-tight sm:text-3xl">
                {data.full}
              </h1>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-fg"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <SunMedium size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {BRANCHES.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => chooseBranch(id)}
                className={`h-11 min-w-16 rounded-full px-4 text-sm font-semibold ${
                  branch === id
                    ? "bg-primary text-primary-fg"
                    : "border border-line bg-surface text-fg"
                }`}
              >
                {GATE_DATA[id].label}
              </button>
            ))}
          </div>
          <nav className="flex gap-1 overflow-x-auto">
            {(
              [
                ["overview", "Overview"],
                ["syllabus", "Syllabus"],
                ["quiz", "Quiz"],
                ["cards", "Cards"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setView(id)}
                className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold ${
                  view === id ? "bg-ink text-bg" : "text-muted"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {view === "overview" && (
          <Overview overall={overall} stats={stats} ready={ready} />
        )}
        {view === "syllabus" && (
          <Syllabus
            branch={branch}
            progress={progress}
            onCycle={cycleTopic}
          />
        )}
        {view === "quiz" && <QuizPanel branch={branch} />}
        {view === "cards" && <CardDeck branch={branch} />}
      </div>
    </main>
  );
}

function Overview({
  overall,
  stats,
  ready,
}: {
  overall: number;
  stats: { subject: { id: string; name: string }; pct: number }[];
  ready: boolean;
}) {
  return (
    <section className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <article className="rounded-card border border-line bg-surface p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-muted">Branch completion</p>
            <p className="font-display text-6xl leading-none tracking-tight sm:text-7xl">
              {ready ? overall : "–"}
              <span className="text-2xl text-muted">%</span>
            </p>
          </div>
          <BookOpen className="text-primary" />
        </div>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Progress is weighted: in progress counts as a third, revised as most of
          the way, mastered as done. It is stored only in this browser, separately
          for each branch.
        </p>
        <div className="mt-6 space-y-3">
          {stats.map((row) => (
            <div key={row.subject.id}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{row.subject.name}</span>
                <span className="tabular-nums text-muted">{ready ? row.pct : 0}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${ready ? row.pct : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </article>
      <Countdown />
    </section>
  );
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const target = new Date(EXAM_ISO).getTime();
  const diff = now == null ? 0 : Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  return (
    <article className="flex flex-col justify-between rounded-card border border-line bg-ink p-5 text-bg sm:p-7">
      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
        <Clock3 size={16} />
        Indicative exam window
      </div>
      <p className="font-display mt-4 text-3xl leading-tight">7 February 2027, 9:30 IST</p>
      <p className="mt-2 text-sm text-bg/70">
        Official GATE dates are announced by IIT organizers each year. This timer
        uses the usual February window so the countdown stays useful.
      </p>
      <div className="mt-6 grid grid-cols-4 gap-2">
        {[
          [days, "Days"],
          [hours, "Hours"],
          [mins, "Min"],
          [secs, "Sec"],
        ].map(([value, label]) => (
          <div key={String(label)} className="rounded-xl bg-bg/10 px-2 py-3 text-center">
            <div className="font-display text-2xl tabular-nums sm:text-3xl">
              {now == null ? "–" : String(value).padStart(2, "0")}
            </div>
            <div className="text-xs uppercase tracking-wide text-bg/60">{label}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

function Syllabus({
  branch,
  progress,
  onCycle,
}: {
  branch: BranchId;
  progress: Record<string, TopicStatus>;
  onCycle: (key: string) => void;
}) {
  const subjects = GATE_DATA[branch].subjects;
  return (
    <section className="space-y-3">
      <p className="text-sm text-muted">
        Tap a topic status to move it forward: not started, in progress, revised, mastered.
      </p>
      {subjects.map((subject) => {
        const done = subject.topics.filter(
          (topic) => progress[progressKey(branch, subject.id, topic.id)] === "mastered",
        ).length;
        return (
          <details
            key={subject.id}
            className="group rounded-card border border-line bg-surface"
            open={subject.id === "GA"}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 sm:px-5">
              <span>
                <span className="block font-semibold">{subject.name}</span>
                <span className="text-sm text-muted">
                  {done}/{subject.topics.length} mastered
                </span>
              </span>
              <span className="text-sm text-muted group-open:hidden">Open</span>
              <span className="hidden text-sm text-muted group-open:inline">Close</span>
            </summary>
            <ul className="divide-y divide-line border-t border-line">
              {subject.topics.map((topic) => {
                const key = progressKey(branch, subject.id, topic.id);
                const status = progress[key] ?? "not_started";
                return (
                  <li
                    key={topic.id}
                    className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <span className="text-sm leading-snug sm:text-base">{topic.name}</span>
                    <button
                      type="button"
                      onClick={() => onCycle(key)}
                      className={`h-10 shrink-0 rounded-full px-3 text-sm font-semibold ${statusClass(status)}`}
                    >
                      {STATUS_LABEL[status]}
                    </button>
                  </li>
                );
              })}
            </ul>
          </details>
        );
      })}
    </section>
  );
}

function statusClass(status: TopicStatus) {
  if (status === "mastered") return "bg-sage text-sage-fg";
  if (status === "revised") return "bg-ink text-bg";
  if (status === "in_progress") return "bg-primary text-primary-fg";
  return "border border-line bg-surface-2 text-muted";
}

function QuizPanel({ branch }: { branch: BranchId }) {
  const subjects = GATE_DATA[branch].subjects;
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "GA");
  const [difficulty, setDifficulty] = useState<"Easy" | "GATE Level" | "Hard">("GATE Level");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [source, setSource] = useState<"grok" | "bank" | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [picked, setPicked] = useState<Record<string, number>>({});

  useEffect(() => {
    setSubjectId(GATE_DATA[branch].subjects[0]?.id ?? "GA");
    setQuestions([]);
    setPicked({});
    setSource(null);
    setError("");
  }, [branch]);

  async function onGenerate() {
    setLoading(true);
    setError("");
    setPicked({});
    try {
      const result = await generateQuiz({ data: { branch, subjectId, difficulty } });
      setQuestions(result.questions);
      setSource(result.source);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate a quiz.");
    } finally {
      setLoading(false);
    }
  }

  const score = questions.reduce((sum, q) => sum + (picked[q.id] === q.answer ? 1 : 0), 0);
  const answered = questions.filter((q) => picked[q.id] !== undefined).length;

  return (
    <section className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
      <form
        className="h-fit space-y-4 rounded-card border border-line bg-surface p-4"
        onSubmit={(event) => {
          event.preventDefault();
          void onGenerate();
        }}
      >
        <label className="block text-sm font-semibold">
          Subject
          <select
            value={subjectId}
            onChange={(event) => setSubjectId(event.target.value)}
            className="mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm"
          >
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Difficulty
          <select
            value={difficulty}
            onChange={(event) =>
              setDifficulty(event.target.value as "Easy" | "GATE Level" | "Hard")
            }
            className="mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm"
          >
            <option>Easy</option>
            <option>GATE Level</option>
            <option>Hard</option>
          </select>
        </label>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-fg disabled:opacity-60"
        >
          <Sparkles size={16} />
          {loading ? "Writing questions…" : "Generate 5-question quiz"}
        </button>
        <p className="text-xs leading-relaxed text-muted">
          Questions are written on demand when the study model is available. Otherwise
          a checked question bank for that subject is used so you can still practice.
        </p>
      </form>

      <div className="space-y-3">
        {error && (
          <p className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-warn">
            {error}
          </p>
        )}
        {questions.length > 0 && (
          <p className="text-sm text-muted">
            {source === "grok" ? "Fresh set" : "Practice bank"} · {score}/{answered || 0} correct
            so far
          </p>
        )}
        {questions.map((question, index) => {
          const choice = picked[question.id];
          const revealed = choice !== undefined;
          return (
            <article key={question.id} className="rounded-card border border-line bg-surface p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                Question {index + 1}
              </p>
              <h2 className="mt-1 text-base font-semibold leading-snug">{question.prompt}</h2>
              <div className="mt-3 space-y-2">
                {question.options.map((option, optionIndex) => {
                  const selected = choice === optionIndex;
                  const correct = question.answer === optionIndex;
                  let tone = "border-line bg-bg";
                  if (revealed && correct) tone = "border-sage bg-sage text-sage-fg";
                  else if (revealed && selected && !correct) tone = "border-warn bg-surface-2";
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={revealed}
                      onClick={() =>
                        setPicked((prev) => ({ ...prev, [question.id]: optionIndex }))
                      }
                      className={`block min-h-11 w-full rounded-xl border px-3 py-2 text-left text-sm ${tone}`}
                    >
                      <span className="mr-2 font-semibold">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>
              {revealed && (
                <p className="mt-3 text-sm leading-relaxed text-muted">{question.explanation}</p>
              )}
            </article>
          );
        })}
        {questions.length === 0 && !loading && (
          <div className="rounded-card border border-dashed border-line bg-surface px-5 py-10 text-center">
            <Layers className="mx-auto text-primary" />
            <p className="mt-3 font-semibold">No quiz yet</p>
            <p className="mt-1 text-sm text-muted">
              Pick a subject and generate five questions.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function CardDeck({ branch }: { branch: BranchId }) {
  const cards = FLASHCARDS[branch];
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [branch]);
  const card = cards[index];

  return (
    <section className="mx-auto max-w-xl">
      <p className="mb-3 text-sm text-muted">
        {card.subject} · {index + 1} of {cards.length}
      </p>
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className="relative min-h-64 w-full rounded-card border border-line bg-surface p-6 text-left shadow-none"
        aria-label="Flip card"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          {flipped ? "Recall" : "Prompt"}
        </span>
        <span className="font-display mt-4 block text-2xl leading-snug">
          {flipped ? card.back : card.front}
        </span>
        <span className="mt-6 block text-sm text-muted">Tap to flip</span>
      </button>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          className="h-11 flex-1 rounded-full border border-line bg-surface text-sm font-semibold"
          onClick={() => {
            setIndex((value) => (value - 1 + cards.length) % cards.length);
            setFlipped(false);
          }}
        >
          Previous
        </button>
        <button
          type="button"
          className="h-11 flex-1 rounded-full bg-primary text-sm font-semibold text-primary-fg"
          onClick={() => {
            setIndex((value) => (value + 1) % cards.length);
            setFlipped(false);
          }}
        >
          Next
        </button>
      </div>
    </section>
  );
}
