import { Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl gradient-btn flex items-center justify-center">
            <span className="text-white font-bold text-sm">PP</span>
          </div>
          <span className="text-lg font-bold text-emerald-deep tracking-tight">
            PakProperty
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative w-10 h-10 rounded-full bg-bg flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Bell size={20} className="text-text" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-gold rounded-full border-2 border-white" />
          </button>
          <button className="w-10 h-10 rounded-full bg-emerald-deep/10 flex items-center justify-center hover:bg-emerald-deep/20 transition-colors">
            <User size={20} className="text-emerald-deep" />
          </button>
        </div>
      </div>
    </header>
  );
}
