import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, ChevronDown, RotateCcw } from "lucide-react";
import products from "../data/products";
import ProductGrid from "./ProductGrid";

const PRICE_RANGES = [
  { id: "under-5000", label: "Under ₹5,000", min: 0, max: 4999 },
  { id: "5000-8000", label: "₹5,000 – ₹8,000", min: 5000, max: 8000 },
  { id: "8000-11000", label: "₹8,000 – ₹11,000", min: 8001, max: 11000 },
  { id: "over-11000", label: "Over ₹11,000", min: 11001, max: Infinity },
];

const COLOR_SWATCHES = {
  Black: "bg-neutral-900",
  White: "bg-white border border-neutral-300",
  Red: "bg-red-600",
  Gray: "bg-neutral-400",
  Pink: "bg-pink-400",
  Blue: "bg-blue-600",
  Green: "bg-emerald-600",
  Beige: "bg-amber-200",
  Purple: "bg-purple-600",
};

function CatalogPage({
  title,
  description,
  lockedGender = null,
  lockedJordan = false,
  saleOnly = false,
  showGenderFilter = true,
}) {
  const [searchParams] = useSearchParams();
  const [showDesktopFilters, setShowDesktopFilters] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const [selectedGenders, setSelectedGenders] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSports, setSelectedSports] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedPriceId, setSelectedPriceId] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  // Sync URL query params (e.g. ?category=Running, ?sport=Running, ?sort=rating, ?gender=Men)
  useEffect(() => {
    const cat = searchParams.get("category");
    const sport = searchParams.get("sport");
    const gender = searchParams.get("gender");
    const sort = searchParams.get("sort");

    setSelectedCategories(cat ? [cat] : []);
    setSelectedSports(sport ? [sport] : []);
    setSelectedGenders(gender && !lockedGender ? [gender] : []);
    setSortBy(sort || "featured");
  }, [searchParams, lockedGender]);

  // Base dataset scoped by page (Men, Women, Kids, Jordan, Sale, All)
  const baseProducts = useMemo(() => {
    return products.filter((p) => {
      if (lockedGender && p.gender !== lockedGender) return false;
      if (lockedJordan && !p.isJordan) return false;
      if (saleOnly && !(p.originalPrice && p.originalPrice > p.price)) {
        return false;
      }
      return true;
    });
  }, [lockedGender, lockedJordan, saleOnly]);

  const availableCategories = useMemo(
    () => [...new Set(baseProducts.map((p) => p.category))],
    [baseProducts]
  );
  const availableSports = useMemo(
    () => [...new Set(baseProducts.map((p) => p.sport))],
    [baseProducts]
  );
  const availableColors = useMemo(
    () => [...new Set(baseProducts.flatMap((p) => p.colors))],
    [baseProducts]
  );
  const availableSizes = useMemo(
    () => [...new Set(baseProducts.flatMap((p) => p.sizes))].sort((a, b) => a - b),
    [baseProducts]
  );

  const toggleItem = (list, setList, value) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const clearAllFilters = () => {
    setSelectedGenders([]);
    setSelectedCategories([]);
    setSelectedSports([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedPriceId("");
  };

  const activeFilterCount =
    selectedGenders.length +
    selectedCategories.length +
    selectedSports.length +
    selectedColors.length +
    selectedSizes.length +
    (selectedPriceId ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const priceRange = PRICE_RANGES.find((r) => r.id === selectedPriceId);

    const list = baseProducts.filter((p) => {
      if (
        selectedGenders.length > 0 &&
        !selectedGenders.includes(p.gender)
      ) {
        return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(p.category)
      ) {
        return false;
      }
      if (selectedSports.length > 0 && !selectedSports.includes(p.sport)) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !p.colors.some((c) => selectedColors.includes(c))
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !p.sizes.some((s) => selectedSizes.includes(s))
      ) {
        return false;
      }
      if (priceRange && (p.price < priceRange.min || p.price > priceRange.max)) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return sorted;
  }, [
    baseProducts,
    selectedGenders,
    selectedCategories,
    selectedSports,
    selectedColors,
    selectedSizes,
    selectedPriceId,
    sortBy,
  ]);

  const filterPanelContent = (
    <div className="space-y-6 text-sm">
      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline underline-offset-4 hover:text-muted"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear All ({activeFilterCount})
        </button>
      )}

      {/* Gender */}
      {showGenderFilter && !lockedGender && (
        <div className="border-b border-neutral-200 pb-5">
          <h3 className="font-semibold text-ink mb-3">Gender</h3>
          <div className="space-y-2">
            {["Men", "Women", "Kids"].map((gender) => (
              <label
                key={gender}
                className="flex items-center gap-2.5 cursor-pointer text-ink/90 hover:text-ink"
              >
                <input
                  type="checkbox"
                  checked={selectedGenders.includes(gender)}
                  onChange={() =>
                    toggleItem(selectedGenders, setSelectedGenders, gender)
                  }
                  className="w-4 h-4 accent-ink rounded border-neutral-300"
                />
                <span>{gender}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Category */}
      <div className="border-b border-neutral-200 pb-5">
        <h3 className="font-semibold text-ink mb-3">Category</h3>
        <div className="space-y-2">
          {availableCategories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-2.5 cursor-pointer text-ink/90 hover:text-ink"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() =>
                  toggleItem(
                    selectedCategories,
                    setSelectedCategories,
                    category
                  )
                }
                className="w-4 h-4 accent-ink rounded border-neutral-300"
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sport */}
      <div className="border-b border-neutral-200 pb-5">
        <h3 className="font-semibold text-ink mb-3">Sport</h3>
        <div className="space-y-2">
          {availableSports.map((sport) => (
            <label
              key={sport}
              className="flex items-center gap-2.5 cursor-pointer text-ink/90 hover:text-ink"
            >
              <input
                type="checkbox"
                checked={selectedSports.includes(sport)}
                onChange={() =>
                  toggleItem(selectedSports, setSelectedSports, sport)
                }
                className="w-4 h-4 accent-ink rounded border-neutral-300"
              />
              <span>{sport}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="border-b border-neutral-200 pb-5">
        <h3 className="font-semibold text-ink mb-3">Shop by Price</h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex items-center gap-2.5 cursor-pointer text-ink/90 hover:text-ink"
            >
              <input
                type="radio"
                name="price-range"
                checked={selectedPriceId === range.id}
                onChange={() =>
                  setSelectedPriceId((prev) =>
                    prev === range.id ? "" : range.id
                  )
                }
                onClick={() => {
                  if (selectedPriceId === range.id) setSelectedPriceId("");
                }}
                className="w-4 h-4 accent-ink"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="border-b border-neutral-200 pb-5">
        <h3 className="font-semibold text-ink mb-3">Size (UK)</h3>
        <div className="grid grid-cols-3 gap-2">
          {availableSizes.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() =>
                  toggleItem(selectedSizes, setSelectedSizes, size)
                }
                className={`py-2 text-xs font-medium rounded border transition-colors ${
                  active
                    ? "bg-ink text-white border-ink"
                    : "bg-white text-ink border-neutral-300 hover:border-ink"
                }`}
              >
                UK {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color */}
      <div className="pb-4">
        <h3 className="font-semibold text-ink mb-3">Colour</h3>
        <div className="grid grid-cols-3 gap-3">
          {availableColors.map((color) => {
            const active = selectedColors.includes(color);
            return (
              <button
                key={color}
                type="button"
                onClick={() =>
                  toggleItem(selectedColors, setSelectedColors, color)
                }
                className="flex flex-col items-center gap-1.5 group"
              >
                <span
                  className={`w-7 h-7 rounded-full ${
                    COLOR_SWATCHES[color] || "bg-neutral-300"
                  } ${
                    active ? "ring-2 ring-offset-2 ring-ink" : "group-hover:scale-110 transition-transform"
                  }`}
                />
                <span className="text-[11px] text-ink">{color}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-neutral-200 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-ink">
            {title}{" "}
            <span className="text-muted text-lg font-normal">
              ({filteredProducts.length})
            </span>
          </h1>
          {description && (
            <p className="text-sm text-muted mt-1 max-w-2xl">{description}</p>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowDesktopFilters((prev) => !prev)}
            className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-muted transition-colors"
          >
            <span>{showDesktopFilters ? "Hide Filters" : "Show Filters"}</span>
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 text-sm font-medium text-ink"
          >
            <span>Filter</span>
            {activeFilterCount > 0 && <span>({activeFilterCount})</span>}
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="appearance-none bg-white border border-neutral-300 rounded-full pl-4 pr-9 py-2 text-sm font-medium text-ink focus:outline-none focus:border-ink cursor-pointer"
            >
              <option value="featured">Sort By: Featured</option>
              <option value="newest">Sort By: Newest</option>
              <option value="rating">Sort By: Top Rated</option>
              <option value="price-desc">Price: High-Low</option>
              <option value="price-asc">Price: Low-High</option>
            </select>
            <ChevronDown className="w-4 h-4 text-ink pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      {/* Main layout: Sidebar + Grid */}
      <div className="flex gap-10 items-start">
        {showDesktopFilters && (
          <aside className="hidden lg:block w-60 shrink-0 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            {filterPanelContent}
          </aside>
        )}

        <div className="flex-1 min-w-0">
          <ProductGrid products={filteredProducts} />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full overflow-y-auto p-6 z-10 shadow-xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-neutral-200">
              <h2 className="text-lg font-semibold text-ink">Filter</h2>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-full hover:bg-cloud"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanelContent}
            <div className="pt-6 sticky bottom-0 bg-white pb-2">
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 rounded-full bg-ink text-white text-sm font-semibold"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default CatalogPage;
