import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted } = useCart();
  const favorite = isWishlisted(product.id);
  const isSale = Boolean(product.originalPrice && product.originalPrice > product.price);
  const discountPercent = isSale
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col">
      <div className="relative overflow-hidden bg-cloud aspect-square">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Favorite button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-transform duration-150 hover:scale-105"
        >
          <Heart
            className={`w-4 h-4 ${
              favorite ? "fill-sale text-sale" : "text-ink"
            }`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      {/* Product metadata */}
      <Link to={`/products/${product.id}`} className="mt-3 block space-y-0.5">
        {product.badge && (
          <p
            className={`text-xs font-semibold ${
              isSale ? "text-sale" : "text-amber-700"
            }`}
          >
            {isSale ? `${discountPercent}% Off` : product.badge}
          </p>
        )}
        <h3 className="text-sm sm:text-base font-medium text-ink leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-muted">
          {product.gender}&apos;s {product.category} Shoes
        </p>
        <p className="text-sm text-muted">
          {product.colors.length}{" "}
          {product.colors.length === 1 ? "Colour" : "Colours"}
        </p>
        <div className="pt-1 flex items-center gap-2 text-sm font-medium">
          <span className={isSale ? "text-sale" : "text-ink"}>
            MRP : ₹{product.price.toLocaleString("en-IN")}
          </span>
          {isSale && (
            <span className="text-muted line-through text-xs">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;
