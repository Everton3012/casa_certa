import Link from "next/link";
import { MessageCircle } from "lucide-react";

const LinkWhats = () => {
  return (
    <Link
      className="inline-flex items-center gap-2 rounded-xl border border-obsidian-700 bg-obsidian-850 px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-blueprint-400/50 hover:bg-obsidian-800"
      target="_blank"
      rel="noopener noreferrer"
      href="https://api.whatsapp.com/send?phone=5571991264179"
    >
      <MessageCircle size={18} className="text-blueprint-400" />
      <span>Falar no WhatsApp</span>
    </Link>
  );
};

export default LinkWhats;
