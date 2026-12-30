import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";

const MEGA_MENU_DATA = [
  {
    name: "New & Featured",
    path: "/products",
    columns: [
      {
        heading: "Featured",
        links: [
          { label: "New Arrivals", to: "/products?filter=new" },
          { label: "Bestsellers", to: "/products?sort=rating" },
          { label: "Member Access", to: "/jordan" },
          { label: "Sale & Offers", to: "/sale" },
        ],
      },
      {
        heading: "Trending",
        links: [
          { label: "Air Motion Runner", to: "/products/1" },
          { label: "Jordan Air Legacy", to: "/products/5" },
          { label: "Featherlight Racer", to: "/products/10" },
          { label: "Stride Elite", to: "/products/4" },
        ],
      },
      {
        heading: "Shop By Sport",
        links: [
          { label: "Running", to: "/sports?sport=Running" },
          { label: "Basketball", to: "/sports?sport=Basketball" },
          { label: "Gym & Training", to: "/sports?sport=Gym+%26+Training" },
          { label: "Lifestyle", to: "/sports?sport=Lifestyle" },
        ],
      },
    ],
  },
  {
    name: "Men",
    path: "/men",
    columns: [
      {
        heading: "Featured",
        links: [
          { label: "New Releases", to: "/men" },
          { label: "Bestsellers", to: "/men?sort=rating" },
          { label: "Jordan Collection", to: "/jordan" },
          { label: "Men's Sale", to: "/sale" },
        ],
      },
      {
        heading: "Shoes",
        links: [
          { label: "All Men's Shoes", to: "/men" },
          { label: "Running", to: "/men?category=Running" },
          { label: "Basketball", to: "/men?category=Basketball" },
          { label: "Training & Gym", to: "/men?category=Training" },
          { label: "Lifestyle", to: "/men?category=Lifestyle" },
        ],
      },
    ],
  },
  {
    name: "Women",
    path: "/women",
    columns: [
      {
        heading: "Featured",
        links: [
          { label: "New Releases", to: "/women" },
          { label: "Bestsellers", to: "/women?sort=rating" },
          { label: "Women's Sale", to: "/sale" },
        ],
      },
      {
        heading: "Shoes",
        links: [
          { label: "All Women's Shoes", to: "/women" },
          { label: "Running", to: "/women?category=Running" },
          { label: "Training & Gym", to: "/women?category=Training" },
          { label: "Lifestyle", to: "/women?category=Lifestyle" },
        ],
      },
    ],
  },
  {
    name: "Kids",
    path: "/kids",
    columns: [
      {
        heading: "Featured",
        links: [
          { label: "New Arrivals", to: "/kids" },
          { label: "All Kids' Shoes", to: "/kids" },
          { label: "Kids' Sale", to: "/sale" },
        ],
      },
      {
        heading: "By Sport",
        links: [
          { label: "Running", to: "/kids?category=Running" },
          { label: "Basketball", to: "/kids?category=Basketball" },
        ],
      },
    ],
  },
  {
    name: "Sale",
    path: "/sale",
    columns: [
      {
        heading: "Shop Sale",
        links: [
          { label: "All Sale Footwear", to: "/sale" },
          { label: "Men's Sale", to: "/sale?gender=Men" },
          { label: "Women's Sale", to: "/sale?gender=Women" },
          { label: "Kids' Sale", to: "/sale?gender=Kids" },
        ],
      },
    ],
  },
  {
    name: "Sport",
    path: "/sports",
    columns: [
      {
        heading: "Shop By Sport",
        links: [
          { label: "All Sports", to: "/sports" },
          { label: "Running", to: "/sports?sport=Running" },
          { label: "Basketball", to: "/sports?sport=Basketball" },
          { label: "Gym & Training", to: "/sports?sport=Gym+%26+Training" },
          { label: "Lifestyle", to: "/sports?sport=Lifestyle" },
        ],
      },
    ],
  },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const { cartCount, wishlistCount, user } = useCart();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activeCategory = MEGA_MENU_DATA.find((item) => item.name === activeMenu);

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b border-neutral-200"
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* Top utility strip (Desktop) */}
      <div className="hidden md:block bg-cloud border-b border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between text-xs font-medium text-ink">
          <div className="flex items-center gap-4">
            <Link to="/jordan" className="hover:text-muted transition-colors">
              Jordan
            </Link>
            <span className="text-neutral-300">|</span>
            <Link to="/sports" className="hover:text-muted transition-colors">
              Athletic Club
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/products" className="hover:text-muted transition-colors">
              Find a Store
            </Link>
            <span className="text-neutral-300">|</span>
            <Link to="/login" className="hover:text-muted transition-colors">
              Help
            </Link>
            <span className="text-neutral-300">|</span>
            <Link to="/login" className="hover:text-muted transition-colors">
              {user ? `Hi, ${user.name}` : "Join Us"}
            </Link>
            {!user && (
              <>
                <span className="text-neutral-300">|</span>
                <Link to="/login" className="hover:text-muted transition-colors">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setActiveMenu(null)}
            className="flex items-center gap-2 text-2xl font-black tracking-tighter text-ink"
          >
            <span className="inline-block w-2.5 h-2.5 bg-ink rounded-full" />
            <span>SWOOSH.</span>
          </Link>

          {/* Desktop Category Links */}
          <div className="hidden lg:flex items-center gap-7">
            {MEGA_MENU_DATA.map((item) => {
              const isActive = activeMenu === item.name;
              return (
                <div
                  key={item.name}
                  onMouseEnter={() => setActiveMenu(item.name)}
                >
                  <Link
                    to={item.path}
                    onFocus={() => setActiveMenu(item.name)}
                    onClick={() => setActiveMenu(null)}
                    aria-expanded={isActive}
                    className={`relative py-5 text-sm font-medium transition-colors ${
                      item.name === "Sale"
                        ? "text-sale hover:text-sale/80"
                        : "text-ink hover:text-muted"
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute left-0 bottom-0 h-0.5 w-full bg-ink transition-transform duration-200 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right Utility Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            <SearchBar className="hidden md:block" />

            <Link
              to="/search"
              aria-label="Search"
              className="md:hidden p-2 rounded-full hover:bg-cloud transition-colors text-ink"
            >
              <Search className="w-5 h-5" strokeWidth={1.75} />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Favorites (${wishlistCount})`}
              className="relative p-2 rounded-full hover:bg-cloud transition-colors text-ink"
            >
              <Heart className="w-5 h-5" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-ink text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping bag (${cartCount})`}
              className="relative p-2 rounded-full hover:bg-cloud transition-colors text-ink"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-ink text-white text-[10px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/login"
              aria-label="Account"
              className="hidden sm:flex p-2 rounded-full hover:bg-cloud transition-colors text-ink"
            >
              <User className="w-5 h-5" strokeWidth={1.75} />
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-full hover:bg-cloud transition-colors text-ink"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Desktop Mega Menu Dropdown */}
      {activeCategory && (
        <div
          className="hidden lg:block absolute left-0 right-0 bg-white border-b border-neutral-200 shadow-lg z-40"
          onMouseEnter={() => setActiveMenu(activeCategory.name)}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="max-w-5xl mx-auto px-10 py-8 grid grid-cols-3 gap-10">
            {activeCategory.columns.map((col) => (
              <div key={col.heading}>
                <h4 className="text-sm font-semibold text-ink mb-3">
                  {col.heading}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        onClick={() => setActiveMenu(null)}
                        className="text-sm text-muted hover:text-ink transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-50 bg-white overflow-y-auto border-t border-neutral-200">
          <div className="px-6 py-6 space-y-6">
            <SearchBar
              className="w-full"
              onNavigate={() => setIsMobileMenuOpen(false)}
            />

            <ul className="space-y-1">
              {MEGA_MENU_DATA.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3 text-xl font-medium border-b border-neutral-100 ${
                      item.name === "Sale" ? "text-sale" : "text-ink"
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="w-5 h-5 text-muted" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/jordan"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 text-xl font-medium border-b border-neutral-100 text-ink"
                >
                  <span>Jordan</span>
                  <ChevronRight className="w-5 h-5 text-muted" />
                </Link>
              </li>
            </ul>

            <div className="pt-4 space-y-3">
              <p className="text-sm text-muted">
                Become a SWOOSH. Member for the best products, inspiration and
                stories in sport.
              </p>
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium"
                >
                  {user ? `Profile (${user.name})` : "Sign In / Join Us"}
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-neutral-300 text-ink text-sm font-medium"
                >
                  Favorites ({wishlistCount})
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
