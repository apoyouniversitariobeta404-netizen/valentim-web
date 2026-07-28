import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/573224685454"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-foreground/15 bg-background/80 py-3.5 pl-3.5 pr-3.5 text-foreground shadow-2xl shadow-foreground/20 backdrop-blur-md transition-all duration-300 hover:pr-6 sm:bottom-8 sm:right-8"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-background">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium tracking-wide opacity-0 transition-all duration-300 group-hover:max-w-xs group-hover:opacity-100">
        Escríbanos ahora
      </span>
    </a>
  );
}
