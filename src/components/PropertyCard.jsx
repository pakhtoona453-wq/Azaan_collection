import { MapPin, Bed, Bath, Maximize, Phone } from "lucide-react";

export default function PropertyCard({ property, style }) {
  return (
    <div
      className="super-ellipse bg-white card-press overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
      style={style}
    >
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 price-tag">{property.price}</div>
        {property.isNew && (
          <div className="absolute top-3 right-3 bg-gold text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            New
          </div>
        )}
        {property.type && (
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-emerald-deep text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {property.type}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-[15px] text-text leading-tight mb-1.5 line-clamp-1">
          {property.title}
        </h3>
        <div className="flex items-center gap-1 text-text-light text-xs mb-3">
          <MapPin size={13} />
          <span className="line-clamp-1">{property.location}</span>
        </div>
        <div className="flex items-center gap-4 text-text-light text-xs mb-3">
          {property.beds > 0 && (
            <span className="flex items-center gap-1">
              <Bed size={14} /> {property.beds}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Bath size={14} /> {property.baths}
          </span>
          <span className="flex items-center gap-1">
            <Maximize size={14} /> {property.area}
          </span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <img
              src={property.agentAvatar}
              alt={property.agent}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="text-xs font-medium text-text">{property.agent}</span>
          </div>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full border border-emerald-deep/20 flex items-center justify-center hover:bg-emerald-deep/5 transition-colors">
              <Phone size={14} className="text-emerald-deep" />
            </button>
            <button className="gradient-btn text-white text-[11px] font-semibold px-4 py-1.5 rounded-xl hover:opacity-90 transition-opacity">
              Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
