import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search as SearchIcon, X } from "lucide-react";
import products from "../data/products";
import ProductGrid from "../components/ProductGrid";

const POPULAR_TERMS = ["Running", "Jordan", "Basketball", "Training", "Women", "Kids"];

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.gender.toLowerCase().includes(trimmed) ||
          p.sport.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : products;

  const handleQueryChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() });
    } else {
      setSearchParams({});
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
      <div className="max-w-2xl mx-auto mb-10">
        <div className="flex items-center bg-cloud rounded-full px-4 py-3 border border-neutral-200 focus-within:border-ink transition-colors">
          <SearchIcon className="w-5 h-5 text-muted shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search shoes, sports, or collections..."
            aria-label="Search catalog"
            className="w-full bg-transparent px-3 text-base text-ink placeholder-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="Clear search"
              className="p-1 text-muted hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="text-xs text-muted mr-1">Popular:</span>
          {POPULAR_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleQueryChange(term)}
              className="px-3 py-1 rounded-full bg-cloud text-xs font-medium text-ink hover:bg-neutral-200 transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 pb-4 border-b border-neutral-200 flex items-baseline justify-between">
        <h1 className="text-xl sm:text-2xl font-medium text-ink">
          {trimmed ? `Results for "${query.trim()}"` : "All Products"}
        </h1>
        <span className="text-sm text-muted">{results.length} items</span>
      </div>

      <ProductGrid products={results} />
    </main>
  );
}

export default Search;
