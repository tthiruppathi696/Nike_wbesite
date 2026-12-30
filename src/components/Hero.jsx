import { Link } from "react-router-dom";
import Button from "./Button";

function Hero() {
  return (
    <section className="relative w-full">
      {/* Full-bleed editorial image */}
      <div className="relative w-full h-[65vh] sm:h-[75vh] bg-neutral-900 overflow-hidden">
        <img
          src="/images/hero/hero-banner.jpg"
          alt="Featured athletic footwear campaign"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

        {/* Editorial overlay on desktop/tablet */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 pb-10 sm:pb-14">
            <div className="max-w-xl text-white">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-2 text-neutral-200">
                New Season Drop
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] mb-4">
                Move With Purpose
              </h1>
              <p className="text-sm sm:text-base text-neutral-200 mb-6 max-w-md">
                Engineered for every mile, cut, and rep. Discover lightweight
                cushioning built to push your pace.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/products">
                  <Button variant="secondary">Shop Now</Button>
                </Link>
                <Link to="/men">
                  <Button variant="primary">Explore Men</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
