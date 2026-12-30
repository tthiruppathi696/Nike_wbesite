import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import CategoryCard from "../components/CategoryCard";
import products from "../data/products";

function Home() {
  const featuredProducts = products.filter((p) => p.isNew).slice(0, 4);
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);

  return (
    <main className="bg-white">
      {/* 1. Hero Campaign */}
      <Hero />

      {/* 2. Featured New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-ink">
            Featured Footwear
          </h2>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-muted transition-colors"
          >
            <span>Shop All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      {/* 3. Shop by Sport / Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-ink mb-6">
          Shop by Sport
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <CategoryCard
            title="Running"
            subtitle="Road & Race"
            image="/images/categories/running.jpg"
            link="/products?category=Running"
          />
          <CategoryCard
            title="Basketball"
            subtitle="Court Ready"
            image="/images/categories/basketball.jpg"
            link="/products?category=Basketball"
          />
          <CategoryCard
            title="Training"
            subtitle="Gym & HIIT"
            image="/images/categories/training.jpg"
            link="/products?category=Training"
          />
          <CategoryCard
            title="Lifestyle"
            subtitle="Everyday Icons"
            image="/images/categories/lifestyle.jpg"
            link="/products?category=Lifestyle"
          />
        </div>
      </section>

      {/* 4. Trending Right Now */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-ink">
            Trending Now
          </h2>
          <Link
            to="/products?sort=rating"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-muted transition-colors"
          >
            <span>View Top Rated</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={trendingProducts} />
      </section>

      {/* 5. Shop by Collection (Men / Women / Kids) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-ink mb-6">
          Shop by Collection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CategoryCard
            title="Men"
            subtitle="Performance & Street"
            image="/images/products/shoe1.jpg"
            link="/men"
            size="large"
          />
          <CategoryCard
            title="Women"
            subtitle="Engineered Fit"
            image="/images/products/shoe4.jpg"
            link="/women"
            size="large"
          />
          <CategoryCard
            title="Kids"
            subtitle="Built for Play"
            image="/images/products/shoe7.jpg"
            link="/kids"
            size="large"
          />
        </div>
      </section>

      {/* 6. Promotional Jordan Campaign Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-4">
        <div className="bg-ink text-white px-6 sm:px-12 py-16 sm:py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400 mb-3">
            Limited Edition
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4">
            The Jordan Collection Has Landed
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 mb-8 max-w-lg mx-auto">
            Iconic silhouettes, reimagined for today. Explore court heritage
            and street-ready cushioning before the drop is gone.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/jordan"
              className="inline-block bg-white text-ink px-7 py-3 rounded-full text-sm font-semibold hover:bg-neutral-200 transition-colors"
            >
              Shop Jordan
            </Link>
            <Link
              to="/sale"
              className="inline-block border border-white/40 text-white px-7 py-3 rounded-full text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Shop Sale
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
