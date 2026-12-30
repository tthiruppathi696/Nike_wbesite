import { useState } from "react";
import { Link } from "react-router-dom";
import { User, LogOut, ShoppingBag, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Login() {
  const { user, login, logout, cartCount, wishlistCount } = useCart();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    const displayName =
      name.trim() || email.split("@")[0].replace(/[._-]/g, " ");
    login({
      name: displayName,
      email: email.trim(),
      memberSince: new Date().getFullYear(),
    });
  };

  if (user) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-14">
        <div className="bg-cloud p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-ink text-white flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-ink capitalize">
                  {user.name}
                </h1>
                <p className="text-sm text-muted">{user.email}</p>
                <p className="text-xs text-muted mt-0.5">
                  SWOOSH. Member since {user.memberSince}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 bg-white text-xs font-semibold text-ink hover:border-ink transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-200">
            <Link
              to="/cart"
              className="bg-white p-5 flex items-center justify-between hover:bg-neutral-50 transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Shopping Bag</p>
                <p className="text-xs text-muted mt-0.5">{cartCount} items</p>
              </div>
              <ShoppingBag className="w-5 h-5 text-ink" />
            </Link>
            <Link
              to="/wishlist"
              className="bg-white p-5 flex items-center justify-between hover:bg-neutral-50 transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Favourites</p>
                <p className="text-xs text-muted mt-0.5">
                  {wishlistCount} saved
                </p>
              </div>
              <Heart className="w-5 h-5 text-ink" />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-md mx-auto px-4 py-14">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xl font-black tracking-tighter text-ink mb-6">
          <span className="inline-block w-2.5 h-2.5 bg-ink rounded-full" />
          <span>SWOOSH.</span>
        </div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          {isRegister
            ? "Become a SWOOSH. Member"
            : "Enter your details to sign in."}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-xs font-medium text-muted mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-ink"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-muted mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-ink"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-ink"
          />
        </div>

        {error && <p className="text-xs text-sale font-medium">{error}</p>}

        <button
          type="submit"
          className="w-full py-3.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
        >
          {isRegister ? "Join Us" : "Sign In"}
        </button>
      </form>

      <p className="text-sm text-muted text-center mt-6">
        {isRegister ? "Already a member?" : "Not a member?"}{" "}
        <button
          type="button"
          onClick={() => {
            setIsRegister((prev) => !prev);
            setError("");
          }}
          className="text-ink font-semibold underline underline-offset-4"
        >
          {isRegister ? "Sign In" : "Join Us"}
        </button>
      </p>
    </main>
  );
}

export default Login;
