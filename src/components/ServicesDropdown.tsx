"use client";
import Link from "next/link";

// Map service names to slugs for routing
const NAME_TO_SLUG: Record<string, string> = {
  "Marketing Streamlining": "marketing",
  "Search Engine Optimisation": "seo",
  Branding: "marketing",
  "Sales Streamlining": "marketing",
  "Web Development": "web-development",
  "Mobile App Development": "mobile-app-development",
  "AI & Engineering": "ai-automation",
  "Strategy & Transformation": "business-strategy",
  "Business Process Solutions": "business-strategy",
  "Restructuring & Performance": "business-strategy",
  "Customised Templates": "business-strategy",
};

const COLUMNS = [
  {
    title: "Marketing",
    color: "#4CD964",
    items: [
      {
        name: "Marketing Streamlining",
        desc: "Optimize your marketing funnel",
      },
      { name: "Search Engine Optimisation", desc: "Drive organic growth" },
      { name: "Branding", desc: "Build a lasting brand identity" },
      { name: "Sales Streamlining", desc: "Accelerate your sales pipeline" },
    ],
  },
  {
    title: "Technology",
    color: "#5AC8FA",
    items: [
      { name: "Web Development", desc: "Modern, scalable web solutions" },
      { name: "Mobile App Development", desc: "Native & cross-platform apps" },
      { name: "AI & Engineering", desc: "Intelligent automation & ML" },
    ],
  },
  {
    title: "Consulting",
    color: "#AF52DE",
    items: [
      {
        name: "Strategy & Transformation",
        desc: "Navigate change with confidence",
      },
      { name: "Business Process Solutions", desc: "Streamline operations" },
      { name: "Restructuring & Performance", desc: "Optimize for growth" },
      { name: "Customised Templates", desc: "Tailored business tools" },
    ],
  },
];

export default function ServicesDropdown() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-10">
      <div className="grid grid-cols-3 gap-12">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3
              className="text-[11px] font-semibold uppercase tracking-widest mb-5"
              style={{ color: col.color }}
            >
              {col.title}
            </h3>
            <ul className="space-y-1">
              {col.items.map((item) => (
                <li key={item.name}>
                  <Link
                    href={
                      NAME_TO_SLUG[item.name]
                        ? `/services/${NAME_TO_SLUG[item.name]}`
                        : "#"
                    }
                    className="block rounded-lg px-3 py-3 transition-all duration-200 hover:bg-gray-50 group"
                  >
                    <span className="block text-[14px] font-medium text-gray-900 group-hover:text-brand-purple transition-colors">
                      {item.name}
                    </span>
                    <span className="block text-[12px] text-gray-600 mt-0.5">
                      {item.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
