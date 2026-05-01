import { Home, Search, Play, MessageCircle, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Search, label: "Search", path: "/search" },
  { icon: Play, label: "Reels", path: "/reels" },
  { icon: MessageCircle, label: "Chats", path: "/chats" },
  { icon: User, label: "Profile", path: "/profile" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/reels") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-[0_-1px_3px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-around max-w-lg mx-auto py-2 px-2">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-0.5 py-1 px-3 transition-colors"
            >
              <Icon
                size={22}
                className={isActive ? "text-emerald-deep" : "text-text-light"}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span
                className={`text-[10px] font-medium ${
                  isActive ? "text-emerald-deep" : "text-text-light"
                }`}
              >
                {label}
              </span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-emerald-deep mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
