import { Search, SlidersHorizontal, MapPin, X } from "lucide-react";
import { useState } from "react";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";

const popularSearches = [
  "DHA Phase 2",
  "Bahria Town",
  "F-10 Islamabad",
  "Blue Area",
  "Bani Gala",
  "E-11",
  "G-13",
  "PWD Housing",
];

const priceRanges = [
  "Under 1 Crore",
  "1-5 Crore",
  "5-10 Crore",
  "10-20 Crore",
  "20+ Crore",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState(null);

  const results = query
    ? properties.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.location.toLowerCase().includes(query.toLowerCase()) ||
          p.type.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="pb-24 pt-16">
      {/* Search Header */}
      <div className="px-4 mt-3">
        <div className="bg-white super-ellipse flex items-center gap-2 px-4 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <Search size={18} className="text-text-light" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by location, type, or name..."
            className="bg-transparent text-text text-sm flex-1 outline-none placeholder-text-light"
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X size={16} className="text-text-light" />
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              showFilters ? "bg-emerald-deep" : "bg-bg"
            }`}
          >
            <SlidersHorizontal
              size={16}
              className={showFilters ? "text-white" : "text-text-light"}
            />
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mx-4 mt-3 bg-white super-ellipse p-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] animate-fade-in-up">
          <h3 className="text-sm font-bold text-text mb-3">Price Range</h3>
          <div className="flex flex-wrap gap-2">
            {priceRanges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedPrice(selectedPrice === range ? null : range)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
                  selectedPrice === range
                    ? "gradient-btn text-white"
                    : "bg-bg text-text-light border border-gray-200"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* No query state */}
      {!query && (
        <>
          {/* Popular Searches */}
          <section className="mt-6 px-4">
            <h2 className="text-base font-bold text-text mb-3">Popular Searches</h2>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => setQuery(search)}
                  className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-full text-xs font-medium text-text-light border border-gray-200 hover:border-emerald-deep/30 transition-colors"
                >
                  <MapPin size={12} className="text-emerald-deep" />
                  {search}
                </button>
              ))}
            </div>
          </section>

          {/* Recent Properties */}
          <section className="mt-6 px-4">
            <h2 className="text-base font-bold text-text mb-3">Recently Listed</h2>
            <div className="grid gap-4">
              {properties
                .filter((p) => p.isNew)
                .map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
            </div>
          </section>
        </>
      )}

      {/* Search Results */}
      {query && (
        <section className="mt-4 px-4">
          <p className="text-xs text-text-light mb-3">
            {results.length} result{results.length !== 1 ? "s" : ""} found
          </p>
          <div className="grid gap-4">
            {results.length > 0 ? (
              results.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bg flex items-center justify-center">
                  <Search size={28} className="text-text-light" />
                </div>
                <p className="text-sm font-semibold text-text">No results found</p>
                <p className="text-xs text-text-light mt-1">
                  Try a different search term
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
