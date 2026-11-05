import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { roles, getQuestions, type Question, type RoleId } from "@/data/questions";
import { MindMap } from "@/components/mind-map";

const LIMIT = 90;

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

function Typed({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = setInterval(() => setN((v) => { if (v >= text.length) { clearInterval(id); return v; } return v + 1; }), 14);
    return () => clearInterval(id);
  }, [text]);
  return (
    <span>
      {text.slice(0, n)}
      <span className="invisible">{text.slice(n)}</span>
    </span>
  );
}

export default function Practice() {
  const params = useParams<{ role: string }>();
  const [, navigate] = useLocation();
  const role = roles.find((r) => r.id === params.role);
  const [seed, setSeed] = useState(0);
  const pool: Question[] = useMemo(
    () => (role ? shuffle(getQuestions(role.id as RoleId)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [role?.id, seed],
  );
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(LIMIT);
  const [revealed, setRevealed] = useState(false);
  const finished = idx >= pool.length;
  const q = pool[idx];

  useEffect(() => {
    if (revealed || finished || left <= 0) return;
    const id = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(id);
  }, [left, revealed, finished]);

  const done = useCallback(() => setRevealed(true), []);
  const next = useCallback(() => { setIdx((i) => i + 1); setLeft(LIMIT); setRevealed(false); window.scrollTo(0, 0); }, []);
  const restart = useCallback(() => { setSeed((s) => s + 1); setIdx(0); setLeft(LIMIT); setRevealed(false); }, []);

  const state = useRef({ revealed, finished, done, next, restart });
  state.current = { revealed, finished, done, next, restart };
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") { navigate("/"); return; }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        const s = state.current;
        if (s.finished) s.restart(); else if (s.revealed) s.next(); else s.done();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [navigate]);

  if (!role) {
    return (
      <Screen>
        <p className="font-pixel text-foreground">unknown role</p>
        <Link href="/" className="mt-8 text-xs text-muted-foreground hover:text-foreground" data-testid="link-home">back home</Link>
      </Screen>
    );
  }

  if (pool.length === 0) {
    return (
      <Screen>
        <p className="font-pixel text-foreground">pool empty</p>
        <p className="mt-3 text-xs text-muted-foreground">no questions loaded for {role.name} yet.</p>
        <Link href="/" className="mt-8 text-xs text-muted-foreground hover:text-foreground" data-testid="link-home">back home</Link>
      </Screen>
    );
  }

  if (finished) {
    return (
      <Screen>
        <p className="font-pixel text-3xl text-foreground rise" data-testid="text-cleared">pool cleared</p>
        <p className="mt-3 text-xs text-muted-foreground rise" style={{ animationDelay: "150ms" }}>{pool.length} questions · {role.name}</p>
        <div className="mt-10 flex gap-6 rise" style={{ animationDelay: "300ms" }}>
          <button onClick={restart} data-testid="button-restart" className="font-pixel text-sm border border-foreground px-5 py-2 hover:bg-foreground hover:text-background transition-colors">play again</button>
          <Link href="/" data-testid="link-home" className="font-pixel text-sm px-5 py-2 text-muted-foreground hover:text-foreground">home</Link>
        </div>
        <p className="mt-6 text-[10px] text-muted-foreground/70 blink">continue?</p>
      </Screen>
    );
  }

  const up = left <= 0;
  const hot = left <= 10;
  const mm = String(Math.floor(left / 60)).padStart(1, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <main className="min-h-[100dvh] flex flex-col px-5 md:px-10">
      <header className="flex items-center justify-between py-5 text-[11px] text-muted-foreground">
        <Link href="/" data-testid="link-exit" className="hover:text-foreground transition-colors">esc · exit</Link>
        <span className="border border-muted-foreground/40 px-1.5 py-0.5" data-testid="text-category">{q.category}</span>
        <span className="font-pixel" data-testid="text-progress">{String(idx + 1).padStart(2, "0")} / {String(pool.length).padStart(2, "0")}</span>
      </header>
      <div className="h-px bg-muted-foreground/15 relative">
        <div className="absolute inset-y-0 left-0 w-full bg-foreground/60 origin-left transition-transform duration-500" style={{ transform: `scaleX(${(idx + (revealed ? 1 : 0)) / pool.length})` }} />
      </div>

      <section className={`flex-1 flex flex-col items-center ${revealed ? "pt-14" : "justify-center"} pb-10`}>
        <h2 key={q.id} className="max-w-2xl text-center text-lg md:text-2xl leading-relaxed text-foreground" data-testid="text-question">
          <Typed text={q.text} />
        </h2>

        <div className="mt-10 flex flex-col items-center">
          <div
            key={left}
            className={`font-pixel text-4xl tabular-nums ${revealed ? "text-muted-foreground" : "tick"} ${hot && !revealed ? "text-accent" : "text-foreground"}`}
            data-testid="text-timer"
          >
            {mm}:{ss}
          </div>
          <div className="mt-2 h-4 text-[11px]">
            {up && !revealed && <span className="font-pixel text-accent blink" data-testid="text-timesup">time's up</span>}
            {revealed && <span className="text-muted-foreground">stopped at {LIMIT - left}s</span>}
            {!up && !revealed && <span className="text-muted-foreground">sketch it or say it out loud</span>}
          </div>
        </div>

        {!revealed ? (
          <button onClick={done} data-testid="button-done" className="mt-10 font-pixel text-sm border border-foreground px-6 py-2 hover:bg-foreground hover:text-background transition-colors">done</button>
        ) : (
          <>
            <div className="mt-12 w-full"><MindMap map={q.map} /></div>
            <button onClick={next} data-testid="button-next" className="mt-12 font-pixel text-sm border border-foreground px-6 py-2 hover:bg-foreground hover:text-background transition-colors rise" style={{ animationDelay: "600ms" }}>
              {idx + 1 === pool.length ? "finish" : "next"}
            </button>
          </>
        )}
        <p className="mt-4 text-[10px] text-muted-foreground/60 hidden md:block">space / enter</p>
      </section>
    </main>
  );
}

function Screen({ children }: { children: ReactNode }) {
  return <main className="min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center">{children}</main>;
}
