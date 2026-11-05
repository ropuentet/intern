import type { MindMap as M } from "@/data/questions";

export function MindMap({ map }: { map: M }) {
  const n = map.branches.length;
  return (
    <div className="w-full max-w-4xl mx-auto" data-testid="mindmap">
      <div className="flex justify-center rise">
        <div className="border border-foreground/80 px-4 py-2 text-sm text-foreground" data-testid="text-map-core">
          {map.core}
        </div>
      </div>
      {/* desktop: rail + columns */}
      <div className="hidden md:block">
        <div className="mx-auto w-px h-5 bg-foreground/40 grow" />
        <div className="relative" style={{ display: "grid", gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>
          {n > 1 && (
            <div
              className="absolute top-0 h-px bg-foreground/40 rise"
              style={{ left: `${50 / n}%`, right: `${50 / n}%`, animationDelay: "150ms" }}
            />
          )}
          {map.branches.map((b, i) => (
            <div key={i} className="flex flex-col items-center px-2">
              <div className="w-px h-5 bg-foreground/40 grow" style={{ animationDelay: `${250 + i * 180}ms` }} />
              <div className="rise text-center" style={{ animationDelay: `${350 + i * 180}ms` }} data-testid={`branch-${i}`}>
                <div className="text-[11px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</div>
                <div className="text-sm text-foreground mt-1">{b.label}</div>
                <ul className="mt-2 space-y-1">
                  {b.points.map((p, j) => (
                    <li key={j} className="text-xs text-muted-foreground leading-snug">{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* mobile: spine */}
      <div className="md:hidden mt-4 ml-4 border-l border-foreground/30 pl-0 space-y-4">
        {map.branches.map((b, i) => (
          <div key={i} className="flex items-start rise" style={{ animationDelay: `${200 + i * 160}ms` }}>
            <div className="w-4 h-px bg-foreground/40 mt-[9px] shrink-0" />
            <div className="pl-2">
              <div className="text-sm text-foreground">
                <span className="text-muted-foreground text-[11px] mr-2">{String(i + 1).padStart(2, "0")}</span>
                {b.label}
              </div>
              <ul className="mt-1 space-y-0.5">
                {b.points.map((p, j) => (
                  <li key={j} className="text-xs text-muted-foreground">{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      {map.keywords.length > 0 && (
        <div className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 rise" style={{ animationDelay: `${400 + n * 180}ms` }}>
          <span className="text-[11px] text-muted-foreground">say:</span>
          {map.keywords.map((k, i) => (
            <span key={i} className="text-xs text-foreground/90" data-testid={`keyword-${i}`}>{k}</span>
          ))}
        </div>
      )}
    </div>
  );
}
