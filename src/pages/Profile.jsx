import {
  Settings,
  Heart,
  Bookmark,
  Clock,
  CreditCard,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Bell,
  Moon,
} from "lucide-react";

const menuItems = [
  { icon: Heart, label: "Favourites", badge: "12", color: "text-red-500" },
  { icon: Bookmark, label: "Saved Properties", badge: "8", color: "text-gold" },
  { icon: Clock, label: "Recently Viewed", badge: null, color: "text-emerald-deep" },
  { icon: CreditCard, label: "My Listings", badge: "3", color: "text-emerald-mid" },
];

const settingsItems = [
  { icon: Bell, label: "Notifications" },
  { icon: Shield, label: "Privacy & Security" },
  { icon: Moon, label: "Dark Mode" },
  { icon: HelpCircle, label: "Help & Support" },
];

export default function Profile() {
  return (
    <div className="pb-24 pt-16">
      {/* Profile Header */}
      <div className="px-4 mt-3">
        <div className="bg-white super-ellipse p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src="https://i.pravatar.cc/150?img=33"
                alt="User"
                className="w-18 h-18 rounded-2xl object-cover border-3 border-emerald-deep/20"
              />
              <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-deep flex items-center justify-center">
                <Settings size={12} className="text-white" />
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-text">Sadia Khan</h2>
              <p className="text-xs text-text-light">Islamabad, Pakistan</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="text-center">
                  <span className="text-sm font-bold text-emerald-deep">12</span>
                  <span className="text-[10px] text-text-light ml-1">Saved</span>
                </div>
                <div className="w-px h-4 bg-gray-200" />
                <div className="text-center">
                  <span className="text-sm font-bold text-emerald-deep">3</span>
                  <span className="text-[10px] text-text-light ml-1">Listings</span>
                </div>
                <div className="w-px h-4 bg-gray-200" />
                <div className="text-center">
                  <span className="text-sm font-bold text-emerald-deep">28</span>
                  <span className="text-[10px] text-text-light ml-1">Inquiries</span>
                </div>
              </div>
            </div>
          </div>
          <button className="w-full mt-4 py-2.5 rounded-xl border-2 border-emerald-deep text-emerald-deep text-sm font-semibold hover:bg-emerald-deep/5 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <div className="mt-4 px-4">
        <div className="bg-white super-ellipse overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          {menuItems.map(({ icon: Icon, label, badge, color }, i) => (
            <button
              key={label}
              className={`w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors text-left ${
                i < menuItems.length - 1 ? "border-b border-gray-50" : ""
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-bg flex items-center justify-center">
                <Icon size={18} className={color} />
              </div>
              <span className="flex-1 text-sm font-medium text-text">{label}</span>
              {badge && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-deep/10 text-emerald-deep text-[10px] font-bold">
                  {badge}
                </span>
              )}
              <ChevronRight size={16} className="text-text-light" />
            </button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="mt-4 px-4">
        <h3 className="text-xs font-semibold text-text-light mb-2 uppercase tracking-wider px-1">
          Settings
        </h3>
        <div className="bg-white super-ellipse overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          {settingsItems.map(({ icon: Icon, label }, i) => (
            <button
              key={label}
              className={`w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors text-left ${
                i < settingsItems.length - 1 ? "border-b border-gray-50" : ""
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-bg flex items-center justify-center">
                <Icon size={18} className="text-text-light" />
              </div>
              <span className="flex-1 text-sm font-medium text-text">{label}</span>
              <ChevronRight size={16} className="text-text-light" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="mt-4 px-4 mb-4">
        <button className="w-full flex items-center gap-3 bg-white super-ellipse px-4 py-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:bg-red-50 transition-colors">
          <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center">
            <LogOut size={18} className="text-red-500" />
          </div>
          <span className="text-sm font-medium text-red-500">Log Out</span>
        </button>
      </div>
    </div>
  );
}
