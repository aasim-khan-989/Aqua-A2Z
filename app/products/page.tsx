import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRight,
  Building2,
  Droplets,
  Filter,
  Settings2,
  Package,
} from "lucide-react";

import { categories } from "../../data/site";

export const metadata: Metadata = {
  title: "RO Parts, PP Filters, Water Jars & RO Products in Aurangabad",
  description:
    "Explore domestic RO, commercial RO, RO spare parts, PP filters, water jar caps, jars and bottles from Aqua A2Z in Aurangabad, Maharashtra.",
};

const icons: Record<string, React.ReactNode> = {
  Droplets: <Droplets />,
  Building2: <Building2 />,
  Settings2: <Settings2 />,
  Filter: <Filter />,
  Package: <Package />,
};

export default function Products() {
  return (
    <>
      <section className="pageHero">
        <div className="container">
          <span className="eyebrow">
            AQUA A2Z PRODUCTS
          </span>

          <h1>
            RO parts, water products & purification supplies.
          </h1>

          <p>
            For homes, shops and businesses. Visit our
            Aurangabad store or enquire online for
            availability and pricing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="productGrid">
            {categories.map((c) => (
              <div
                className="productCard"
                key={c.slug}
              >
                <div className="icon">
                  {icons[c.icon] ?? <Package />}
                </div>

                <h3>{c.title}</h3>

                <p>{c.description}</p>

                <Link
                  className="arrow"
                  href={`/products/${c.slug}`}
                >
                  Explore {c.title}
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}