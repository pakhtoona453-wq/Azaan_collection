import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  MapPin,
  ChevronLeft,
  Phone,
  Bookmark,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { reels } from "../data/properties";

function ReelCard({ reel, isActive }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [muted, setMuted] = useState(true);
  const likeCount = liked ? reel.likes + 1 : reel.likes;

  return (
    <div className="relative w-full h-full bg-black snap-start snap-always">
      {/* Background Image (simulating video) */}
      <img
        src={reel.video}
        alt={reel.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 pt-12 pb-4">
        <ChevronLeft
          size={24}
          className="text-white cursor-pointer"
          onClick={() => window.history.back()}
        />
        <span className="text-white font-bold text-base">Reels</span>
        <button onClick={() => setMuted(!muted)}>
          {muted ? (
            <VolumeX size={22} className="text-white" />
          ) : (
            <Volume2 size={22} className="text-white" />
          )}
        </button>
      </div>

      {/* Right Side Actions */}
      <div className="absolute right-3 bottom-52 z-10 flex flex-col items-center gap-5">
        <button onClick={() => setLiked(!liked)} className="flex flex-col items-center">
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center ${
              liked ? "bg-red-500" : "bg-white/20 backdrop-blur-md"
            } transition-colors`}
          >
            <Heart
              size={22}
              className="text-white"
              fill={liked ? "white" : "none"}
            />
          </div>
          <span className="text-white text-[10px] mt-1 font-medium">
            {likeCount >= 1000
              ? `${(likeCount / 1000).toFixed(1)}k`
              : likeCount}
          </span>
        </button>

        <button className="flex flex-col items-center">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
            <MessageCircle size={22} className="text-white" />
          </div>
          <span className="text-white text-[10px] mt-1 font-medium">
            {reel.comments}
          </span>
        </button>

        <button className="flex flex-col items-center">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Share2 size={22} className="text-white" />
          </div>
          <span className="text-white text-[10px] mt-1 font-medium">
            {reel.shares}
          </span>
        </button>

        <button onClick={() => setSaved(!saved)}>
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center ${
              saved ? "bg-gold" : "bg-white/20 backdrop-blur-md"
            } transition-colors`}
          >
            <Bookmark
              size={22}
              className="text-white"
              fill={saved ? "white" : "none"}
            />
          </div>
        </button>
      </div>

      {/* Bottom Info - Glassmorphic Panel */}
      <div className="absolute bottom-6 left-3 right-16 z-10">
        {/* Agent */}
        <div className="flex items-center gap-2 mb-3">
          <img
            src={reel.agentAvatar}
            alt={reel.agent}
            className="w-9 h-9 rounded-full border-2 border-white object-cover"
          />
          <div>
            <span className="text-white font-semibold text-sm">{reel.agent}</span>
            <span className="text-white/60 text-[10px] ml-2">Agent</span>
          </div>
          <button className="ml-auto px-3 py-1 rounded-full border border-white/50 text-white text-[10px] font-semibold">
            Follow
          </button>
        </div>

        {/* Glassmorphic Details */}
        <div className="glass-dark rounded-2xl p-3.5">
          <h3 className="text-white font-bold text-sm mb-1 line-clamp-1">
            {reel.title}
          </h3>
          <div className="flex items-center gap-1 mb-2">
            <MapPin size={12} className="text-white/60" />
            <span className="text-white/60 text-[11px]">{reel.location}</span>
          </div>
          <p className="text-white/50 text-[11px] mb-3 line-clamp-2">
            {reel.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="price-tag bg-navy text-sm">{reel.price}</span>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Phone size={16} className="text-white" />
              </button>
              <button className="gradient-btn text-white text-[11px] font-semibold px-4 py-2 rounded-xl">
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Reels() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="fixed inset-0 bg-black">
      <div
        className="h-full overflow-y-scroll snap-y snap-mandatory"
        onScroll={(e) => {
          const idx = Math.round(
            e.target.scrollTop / e.target.clientHeight
          );
          setCurrentIndex(idx);
        }}
      >
        {reels.map((reel, i) => (
          <div key={reel.id} className="h-full w-full">
            <ReelCard reel={reel} isActive={i === currentIndex} />
          </div>
        ))}
      </div>
    </div>
  );
}
