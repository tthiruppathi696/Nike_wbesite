import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PROMOS = [
  {
    title: "Free Delivery",
    detail: "Applies to orders of ₹4,999 or more.",
    linkText: "Shop Now",
    to: "/products",
  },
  {
    title: "New Season Arrivals",
    detail: "Explore the latest running & training drops.",
    linkText: "Explore New",
    to: "/products?filter=new",
  },
  {  
    title: "End of Season Sale",
    detail: "Save up to 20% on selected footwear.",
    linkText: "Shop Sale",
    to: "/sale",
  },
];

function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PROMOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = PROMOS[index];

  return (
    <div className="bg-cloud text-ink border-b border-neutral-200 py-2 px-4 text-center">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs">
        <span className="font-semibold">{current.title}</span>
        <span className="text-muted hidden sm:inline">—</span>
        <span className="text-ink/80">{current.detail}</span>
        <Link
          to={current.to}
          className="underline underline-offset-2 font-medium hover:text-muted transition-colors"
        >
          {current.linkText}
        </Link>
      </div>
    </div>
  );
}

export default AnnouncementBar;
