import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function WhatsAppFAB() {
  const location = useLocation();
  if (location.pathname === "/reels") return null;

  return (
    <a
      href="https://wa.me/923001234567"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full bg-whatsapp flex items-center justify-center whatsapp-pulse hover:scale-110 transition-transform"
    >
      <MessageCircle size={26} className="text-white" fill="white" />
    </a>
  );
}
