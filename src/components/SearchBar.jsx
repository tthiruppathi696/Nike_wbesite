import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import products from "../data/products";

function SearchBar({ className = "", onNavigate }) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed) ||
            p.gender.toLowerCase().includes(trimmed) ||
            p.sport.toLowerCase().includes(trimmed)
        )
        .slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    setIsOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    if (onNavigate) onNavigate();
  };

  const handleSelectProduct = (id) => {
    setIsOpen(false);
    setQuery("");
    navigate(`/products/${id}`);
    if (onNavigate) onNavigate();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form
        onSubmit={handleSubmit}
        className="flex items-center bg-cloud hover:bg-neutral-200/80 transition-colors rounded-full px-3 py-1.5"
      >
        <button
          type="submit"
          aria-label="Submit search"
          className="text-ink p-1 rounded-full hover:bg-neutral-200 transition-colors"
        >
          <Search className="w-4 h-4" strokeWidth={2} />
        </button>
        <input
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Search"
          aria-label="Search products"
          className="bg-transparent text-sm text-ink placeholder-muted focus:outline-none w-28 lg:w-40 px-2"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="text-muted hover:text-ink p-0.5"
          >
            <X className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        )}
      </form>

      {isOpen && trimmed.length > 0 && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white border border-neutral-200 shadow-xl rounded-lg z-50 overflow-hidden">
          {matches.length > 0 ? (
            <div>
              <p className="px-4 pt-3 pb-1 text-xs font-medium uppercase tracking-wider text-muted">
                Top Suggestions
              </p>
              <ul>
                {matches.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectProduct(item.id)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-cloud transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-11 h-11 object-cover bg-cloud rounded"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-ink truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted">
                          {item.gender}&apos;s {item.category} · ₹
                          {item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full text-center text-xs font-medium text-ink py-2.5 border-t border-neutral-100 hover:bg-cloud transition-colors"
              >
                View all results for &ldquo;{query.trim()}&rdquo;
              </button>
            </div>
          ) : (
            <div className="p-4 text-sm text-muted text-center">
              No matching gear found for &ldquo;{query.trim()}&rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
