import { Link } from "react-router-dom";
import { Globe } from "lucide-react";

function Footer() {
  const footerColumns = [
    {
      title: "Resources",
      links: [
        { label: "Find A Store", to: "/products" },
        { label: "Become A Member", to: "/login" },
        { label: "Running Shoe Finder", to: "/sports" },
        { label: "Send Us Feedback", to: "/login" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Get Help", to: "/login" },
        { label: "Order Status", to: "/cart" },
        { label: "Delivery & Shipping", to: "/cart" },
        { label: "Returns", to: "/cart" },
        { label: "Payment Options", to: "/cart" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About SWOOSH.", to: "/products" },
        { label: "News", to: "/products" },
        { label: "Careers", to: "/products" },
        { label: "Investors", to: "/products" },
        { label: "Sustainability", to: "/products" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-neutral-200 text-ink mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium text-ink mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-sm text-muted hover:text-ink transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Regional indicator */}
          <div className="flex lg:justify-end items-start">
            <div className="inline-flex items-center gap-2 text-sm text-muted">
              <Globe className="w-4 h-4 text-ink" strokeWidth={1.75} />
              <span className="font-medium text-ink">India</span>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} SWOOSH. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/products" className="hover:text-ink transition-colors">
              Guides
            </Link>
            <Link to="/products" className="hover:text-ink transition-colors">
              Terms of Sale
            </Link>
            <Link to="/products" className="hover:text-ink transition-colors">
              Terms of Use
            </Link>
            <Link to="/products" className="hover:text-ink transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
