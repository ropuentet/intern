import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-pixel text-5xl text-foreground">404</p>
      <p className="mt-4 text-xs text-muted-foreground">this cabinet is out of order<span className="blink">_</span></p>
      <Link href="/" data-testid="link-home" className="mt-10 font-pixel text-sm border border-foreground px-5 py-2 hover:bg-foreground hover:text-background transition-colors">back home</Link>
    </main>
  );
}
