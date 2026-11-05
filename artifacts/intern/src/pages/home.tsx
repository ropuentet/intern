import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { roles, getQuestions, type RoleId } from "@/data/questions";

export default function Home() {
  const [, navigate] = useLocation();
  const [sel, setSel] = useState<RoleId>("pm");
  const qs = getQuestions(sel);
  const mix = ["behavioral", "situational", "technical", "motivational"]
    .map((c) => [c, qs.filter((q) => q.category === c).length] as const)
    .filter(([, n]) => n > 0);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const i = roles.findIndex((r) => r.id === sel);
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); setSel(roles[(i + 1) % roles.length].id); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); setSel(roles[(i - 1 + roles.length) % roles.length].id); }
      if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) navigate(`/practice/${sel}`);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [sel, navigate]);

  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-6">
      <div className="rise flex items-start gap-2">
        <h1 className="font-pixel text-5xl md:text-6xl text-foreground" data-testid="text-title">intern</h1>
        <span className="font-pixel text-[10px] text-muted-foreground border border-muted-foreground/50 px-1 mt-1">beta</span>
      </div>
      <p className="rise mt-3 text-xs text-muted-foreground" style={{ animationDelay: "120ms" }}>one question. ninety seconds. no audience.</p>

      <div className="mt-14 w-full max-w-xs space-y-1 rise" style={{ animationDelay: "240ms" }}>
        {roles.map((r) => {
          const on = r.id === sel;
          return (
            <button
              key={r.id}
              onClick={() => setSel(r.id)}
              data-testid={`button-role-${r.id}`}
              className={`w-full text-left px-3 py-2 flex items-baseline gap-3 transition-opacity ${on ? "opacity-100" : "opacity-40 hover:opacity-70"}`}
            >
              <span className={`text-xs w-3 ${on ? "blink" : "invisible"}`}>&gt;</span>
              <span className="text-sm">{r.name}</span>
              {on && <span className="ml-auto text-[10px] text-muted-foreground hidden sm:inline">{r.tagline}</span>}
            </button>
          );
        })}
      </div>

      <div className="mt-6 h-4 text-[11px] text-muted-foreground" data-testid="text-pool">
        {qs.length === 0 ? "pool loading. check back soon." : `${qs.length} questions · ${mix.map(([c, n]) => `${n} ${c}`).join(" · ")}`}
      </div>

      <button
        onClick={() => navigate(`/practice/${sel}`)}
        disabled={qs.length === 0}
        data-testid="button-start"
        className="mt-10 font-pixel text-sm border border-foreground px-6 py-3 hover:bg-foreground hover:text-background transition-colors disabled:opacity-30 disabled:pointer-events-none"
      >
        start practice
      </button>
      <p className="mt-4 text-[10px] text-muted-foreground/70 blink">press enter</p>
    </main>
  );
}
