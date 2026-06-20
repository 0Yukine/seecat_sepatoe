import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-elegant hover:scale-110 transition-transform"
      style={{ background: "var(--whatsapp)" }}
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: "var(--whatsapp)" }} />
    </a>
  );
}
