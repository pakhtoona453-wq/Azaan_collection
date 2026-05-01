import { Search, SlidersHorizontal, TrendingUp, Star, ArrowRight } from "lucide-react";
import { useState } from "react";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";

const categories = ["All", "Villa", "House", "Apartment", "Penthouse", "Commercial", "Farmhouse"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? properties
      : properties.filter((p) => p.type === activeCategory);

  const featured = properties.filter((p) => p.featured);

  return (
    <div className="pb-24 pt-16">
      {/* Hero Section */}
      <div className="relative h-52 mx-4 mt-3 super-ellipse overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h1 className="text-white text-xl font-bold mb-1">
            Find Your Dream Property
          </h1>
          <p className="text-white/70 text-xs">
            Islamabad &amp; Rawalpindi ki behtareen properties
          </p>
        </div>

        {/* Glassmorphic Search Bar */}
        <div className="absolute -bottom-5 left-4 right-4">
          <div className="glass rounded-2xl flex items-center gap-2 px-4 py-3 shadow-lg">
            <Search size={18} className="text-white/80" />
            <input
              type="text"
              placeholder="Search location, property type..."
              className="bg-transparent text-white placeholder-white/60 text-sm flex-1 outline-none"
            />
            <button className="w-8 h-8 rounded-xl bg-gold flex items-center justify-center">
              <SlidersHorizontal size={14} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mx-4 mt-10">
        {[
          { icon: TrendingUp, label: "Hot Deals", value: "24+" },
          { icon: Star, label: "Premium", value: "150+" },
          { icon: ArrowRight, label: "New Today", value: "8" },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="bg-white super-ellipse p-3 text-center shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
          >
            <div className="w-9 h-9 mx-auto mb-1.5 rounded-xl bg-emerald-deep/10 flex items-center justify-center">
              <Icon size={18} className="text-emerald-deep" />
            </div>
            <div className="text-lg font-bold text-emerald-deep">{value}</div>
            <div className="text-[10px] text-text-light font-medium">{label}</div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="mt-6 px-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "gradient-btn text-white shadow-md"
                  : "bg-white text-text-light border border-gray-200 hover:border-emerald-deep/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Properties */}
      {activeCategory === "All" && (
        <section className="mt-6">
          <div className="flex items-center justify-between px-4 mb-3">
            <h2 className="text-base font-bold text-text">Featured Properties</h2>
            <button className="text-xs font-semibold text-emerald-deep flex items-center gap-1">
              View All <ArrowRight size={12} />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
            {featured.map((property) => (
              <div key={property.id} className="min-w-[280px] max-w-[280px]">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* All Properties */}
      <section className="mt-6 px-4">
        <h2 className="text-base font-bold text-text mb-3">
          {activeCategory === "All" ? "All Properties" : activeCategory}
        </h2>
        <div className="grid gap-4">
          {filtered.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
