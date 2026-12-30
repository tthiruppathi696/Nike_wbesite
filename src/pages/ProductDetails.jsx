import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  Check,
  Star,
  Truck,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import ProductGrid from "../components/ProductGrid";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === String(id));
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [showSpecs, setShowSpecs] = useState(true);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(null);
      setSizeError(false);
      setAddedSuccess(false);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, product]);

  if (!product) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-ink mb-3">
          Product Not Found
        </h1>
        <p className="text-sm text-muted mb-6">
          The product you are looking for is unavailable or may have been moved.
        </p>
        <Link
          to="/products"
          className="inline-block px-6 py-3 rounded-full bg-ink text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
        >
          Browse All Footwear
        </Link>
      </main>
    );
  }

  const favorite = isWishlisted(product.id);
  const isSale = Boolean(
    product.originalPrice && product.originalPrice > product.price
  );
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, {
      size: selectedSize,
      color: selectedColor || product.colors[0],
      quantity: 1,
    });
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 3000);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-ink transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          to={`/${product.gender.toLowerCase()}`}
          className="hover:text-ink transition-colors"
        >
          {product.gender}
        </Link>
        <span>/</span>
        <span className="text-ink font-medium">{product.name}</span>
      </nav>

      {/* Main 2-Column PDP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-cloud aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span
                className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
                  isSale ? "bg-sale text-white" : "bg-white text-ink"
                }`}
              >
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {product.name}
            </h1>
            <p className="text-base text-muted mt-1">
              {product.gender}&apos;s {product.category} Shoes
            </p>
            <div className="flex items-center gap-2 mt-2 text-sm text-ink">
              <Star className="w-4 h-4 fill-ink text-ink" />
              <span className="font-medium">{product.rating}</span>
              <span className="text-muted">· {product.sport}</span>
            </div>
          </div>

          {/* Pricing */}
          <div>
            <div className="flex items-baseline gap-3">
              <span
                className={`text-lg font-semibold ${
                  isSale ? "text-sale" : "text-ink"
                }`}
              >
                MRP : ₹{product.price.toLocaleString("en-IN")}
              </span>
              {isSale && (
                <span className="text-sm text-muted line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <p className="text-xs text-muted mt-0.5">
              incl. of taxes (Also includes all applicable duties)
            </p>
          </div>

          {/* Colour Selection */}
          <div>
            <p className="text-sm font-medium text-ink mb-2.5">
              Colour: <span className="text-muted">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const active = selectedColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-neutral-300 bg-white text-ink hover:border-ink"
                    }`}
                  >
                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span
                className={`text-sm font-medium ${
                  sizeError ? "text-sale" : "text-ink"
                }`}
              >
                Select Size (UK)
              </span>
              <span className="text-xs text-muted">Standard Fit</span>
            </div>
            <div
              className={`grid grid-cols-3 sm:grid-cols-5 gap-2 p-1 rounded ${
                sizeError ? "ring-1 ring-sale" : ""
              }`}
            >
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`py-3 text-sm font-medium rounded border transition-colors ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-neutral-300 bg-white text-ink hover:border-ink"
                    }`}
                  >
                    UK {size}
                  </button>
                );
              })}
            </div>
            {sizeError && (
              <p className="text-xs text-sale mt-2 font-medium">
                Please select a size before adding to your bag.
              </p>
            )}
          </div>

          {/* Primary Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleAddToBag}
              className="w-full py-4 rounded-full bg-ink text-white text-sm font-semibold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag</span>
              )}
            </button>

            {addedSuccess && (
              <Link
                to="/cart"
                className="w-full py-3 rounded-full bg-cloud text-ink text-sm font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center"
              >
                View Bag &amp; Checkout
              </Link>
            )}

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="w-full py-4 rounded-full border border-neutral-300 bg-white text-ink text-sm font-semibold hover:border-ink transition-colors flex items-center justify-center gap-2"
            >
              <Heart
                className={`w-4 h-4 ${
                  favorite ? "fill-sale text-sale" : "text-ink"
                }`}
              />
              <span>{favorite ? "Favourited" : "Favourite"}</span>
            </button>
          </div>

          {/* Description */}
          <div className="pt-4 border-t border-neutral-200">
            <p className="text-sm text-ink/90 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specifications Accordion */}
          <div className="border-t border-neutral-200 pt-4">
            <button
              type="button"
              onClick={() => setShowSpecs((prev) => !prev)}
              className="w-full flex items-center justify-between text-sm font-semibold text-ink py-1"
            >
              <span>Product Specifications</span>
              {showSpecs ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {showSpecs && product.specs && (
              <ul className="mt-3 space-y-2 text-sm text-muted list-disc pl-5">
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Delivery & Returns */}
          <div className="border-t border-neutral-200 pt-4 space-y-3 text-xs text-muted">
            <div className="flex items-start gap-3">
              <Truck className="w-4 h-4 text-ink shrink-0 mt-0.5" />
              <span>
                Free standard delivery on orders of ₹4,999 or more. Dispatched
                within 24 hours.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="w-4 h-4 text-ink shrink-0 mt-0.5" />
              <span>
                Free 30-day returns on unworn items with original packaging.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-10 border-t border-neutral-200">
          <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-ink mb-6">
            You Might Also Like
          </h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </main>
  );
}

export default ProductDetails;
