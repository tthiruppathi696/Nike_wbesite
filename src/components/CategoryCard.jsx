import { Link } from "react-router-dom";

function CategoryCard({ title, subtitle, image, link, size = "normal" }) {
  const heightClass = size === "large" ? "h-80 sm:h-[420px]" : "h-64 sm:h-72";

  return (
    <Link
      to={link}
      className="group block relative overflow-hidden bg-cloud"
    >
      <div className={`relative ${heightClass} overflow-hidden`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      </div>
      <div className="absolute bottom-5 left-5 right-5 text-white">
        {subtitle && (
          <p className="text-xs uppercase tracking-wider text-neutral-200 mb-1">
            {subtitle}
          </p>
        )}
        <h3 className="text-xl font-semibold tracking-tight mb-2">{title}</h3>
        <span className="inline-block bg-white text-ink px-4 py-1.5 rounded-full text-xs font-semibold group-hover:bg-neutral-200 transition-colors">
          Shop
        </span>
      </div>
    </Link>
  );
}

export default CategoryCard;
