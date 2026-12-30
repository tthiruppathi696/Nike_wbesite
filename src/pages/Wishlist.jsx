import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import ProductGrid from "../components/ProductGrid";

function Wishlist() {
  const { wishlist } = useCart();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
      <div className="flex items-baseline justify-between pb-6 border-b border-neutral-200 mb-8">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-ink">
          Favourites{" "}
          <span className="text-muted text-lg font-normal">
            ({savedProducts.length})
          </span>
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-16 text-center bg-cloud">
          <Heart className="w-10 h-10 text-muted mx-auto mb-3" strokeWidth={1.5} />
          <p className="text-base font-medium text-ink mb-1">
            Items added to your Favourites will be saved here.
          </p>
          <p className="text-sm text-muted mb-6">
            Tap the heart icon on any product to save it for later.
          </p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 rounded-full bg-ink text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <ProductGrid products={savedProducts} />
      )}
    </main>
  );
}

export default Wishlist;
