import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 w-full border-b border-foreground/10 bg-background/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.jpeg"
            alt="Valentim Servicios Inmobiliarios y Financieros"
            width={36}
            height={36}
            className="rounded-full bg-white"
          />
          <span className="hidden font-serif text-lg tracking-wide text-foreground sm:inline">
            Valentim
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-foreground/70">
          <Link
            href="/lotes"
            className="transition-colors hover:text-foreground"
          >
            Todos los lotes
          </Link>
          <Link
            href="/#blueprint"
            className="rounded-full border border-foreground/20 bg-foreground/[0.03] px-5 py-2.5 text-foreground backdrop-blur-md transition-all duration-300 hover:border-accent/50 hover:bg-foreground/[0.06]"
          >
            Diagnóstico
          </Link>
        </nav>
      </div>
    </header>
  );
}
