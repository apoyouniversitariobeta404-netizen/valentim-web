import Image from "next/image";
import { Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-foreground/10 bg-background px-6 py-16 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <Image
          src="/images/logo.jpeg"
          alt="Valentim Servicios Inmobiliarios y Financieros"
          width={44}
          height={44}
          className="rounded-full bg-white"
        />

        <div className="flex flex-col items-center gap-3 text-sm text-foreground/60">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" />
            Melgar, Carmen de Apicalá y Cunday (Tolima) · CC. Paseo Villa del
            Río, Bogotá (con cita previa)
          </span>
          <a
            href="https://wa.me/573224685454"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <MessageCircle className="h-4 w-4 text-accent" />
            +57 322 468 5454
          </a>
          <a
            href="mailto:inmobiliariavalentim@gmail.com"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <Mail className="h-4 w-4 text-accent" />
            inmobiliariavalentim@gmail.com
          </a>
        </div>

        <p className="text-xs uppercase tracking-[0.2em] text-foreground/30">
          © {new Date().getFullYear()} Valentim Inmobiliaria — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
