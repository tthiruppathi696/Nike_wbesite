import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, Heart, CheckCircle2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const FREE_SHIPPING_THRESHOLD = 4999;
const DELIVERY_FEE = 350;

function Cart() {
  const {
    cart,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
    clearCart,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const qualifiesFreeShipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const deliveryCost = cart.length === 0 || qualifiesFreeShipping ? 0 : DELIVERY_FEE;
  const total = cartSubtotal + deliveryCost;

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <main className="max-w-xl mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink mb-3">
          Order Confirmed
        </h1>
        <p className="text-sm text-muted mb-8">
          Thank you for shopping with SWOOSH. Your gear is being prepared for
          dispatch.
        </p>
        <Link
          to="/products"
          className="inline-block px-7 py-3.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
      <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-ink mb-8">
        Bag
      </h1>

      {cart.length === 0 ? (
        <div className="py-16 text-center bg-cloud">
          <ShoppingBag className="w-10 h-10 text-muted mx-auto mb-3" strokeWidth={1.5} />
          <p className="text-base font-medium text-ink mb-1">
            There are no items in your bag.
          </p>
          <p className="text-sm text-muted mb-6">
            Explore our latest footwear and add your favorites.
          </p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 rounded-full bg-ink text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
          >
            Shop Footwear
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Bag Items */}
          <div className="lg:col-span-8 divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {cart.map((item) => {
              const saved = isWishlisted(item.productId);
              return (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="py-6 flex gap-4 sm:gap-6"
                >
                  <Link
                    to={`/products/${item.productId}`}
                    className="w-24 h-24 sm:w-32 sm:h-32 bg-cloud shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <Link
                          to={`/products/${item.productId}`}
                          className="text-base font-semibold text-ink hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm sm:text-base font-semibold text-ink whitespace-nowrap">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <p className="text-sm text-muted mt-0.5">
                        {item.gender}&apos;s {item.category} Shoes
                      </p>
                      <p className="text-sm text-muted mt-0.5">
                        Colour: {item.color} · Size: UK {item.size}
                      </p>
                    </div>

                    {/* Quantity & Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                      <div className="inline-flex items-center border border-neutral-300 rounded-full">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="p-2 text-ink hover:bg-cloud rounded-l-full"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-medium text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                          className="p-2 text-ink hover:bg-cloud rounded-r-full"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.productId)}
                          aria-label="Save to favorites"
                          className="p-2 text-muted hover:text-ink transition-colors"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              saved ? "fill-sale text-sale" : ""
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.productId,
                              item.size,
                              item.color
                            )
                          }
                          aria-label="Remove item"
                          className="p-2 text-muted hover:text-sale transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 bg-cloud p-6 space-y-5">
            <h2 className="text-lg font-semibold text-ink">Summary</h2>

            {!qualifiesFreeShipping && (
              <p className="text-xs text-muted bg-white p-3 border border-neutral-200">
                Add{" "}
                <span className="font-semibold text-ink">
                  ₹{(FREE_SHIPPING_THRESHOLD - cartSubtotal).toLocaleString("en-IN")}
                </span>{" "}
                more to qualify for Free Delivery.
              </p>
            )}

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-ink">
                <span>Subtotal</span>
                <span>₹{cartSubtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-ink">
                <span>Estimated Delivery &amp; Handling</span>
                <span>
                  {deliveryCost === 0
                    ? "Free"
                    : `₹${deliveryCost.toLocaleString("en-IN")}`}
                </span>
              </div>
              <div className="border-t border-neutral-300 pt-3 flex justify-between text-base font-semibold text-ink">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-4 rounded-full bg-ink text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
