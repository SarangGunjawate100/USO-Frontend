import { useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import { Container, PageBanner, Section, usePageTitle } from "../components/ui";
import { CartIcon, CheckIcon } from "../components/icons";
import { products } from "../data/site";

export default function Shop() {
  usePageTitle("Shop");
  const { t, i18n } = useTranslation();
  const loc = useLocalized();
  const [active, setActive] = useState("all");
  const [cart, setCart] = useState<Record<string, number>>({});

  const categories = useMemo(() => {
    const map = new Map<string, { en: string; mr: string }>();
    products.forEach((p) => map.set(p.category.en, p.category));
    return Array.from(map.values());
  }, []);

  const list = products.filter(
    (p) => active === "all" || p.category.en === active
  );
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = products.reduce(
    (sum, p) => sum + (cart[p.id] ?? 0) * p.price,
    0
  );

  const price = (n: number) =>
    `₹${n.toLocaleString(i18n.language === "mr" ? "mr-IN" : "en-IN")}`;

  return (
    <>
      <PageBanner
        kicker={t("The Shop")}
        title={t("Gatha, Books & Sacred Goods")}
        subtitle={t(
          "Traditional literature, Gatha publications and authentic merchandise — delivered with devotion."
        )}
      />

      <Section>
        <Container>
          {/* Toolbar */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              <Chip active={active === "all"} onClick={() => setActive("all")}>
                {t("All")}
              </Chip>
              {categories.map((c) => (
                <Chip
                  key={c.en}
                  active={active === c.en}
                  onClick={() => setActive(c.en)}
                >
                  {loc(c)}
                </Chip>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-sm font-semibold text-maroon-700">
              <CartIcon className="h-5 w-5 text-saffron-600" />
              {cartCount} {t("items")}
              {cartTotal > 0 && (
                <span className="text-saffron-600">· {price(cartTotal)}</span>
              )}
            </div>
          </div>

          {/* Product grid */}
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {list.map((p) => {
              const qty = cart[p.id] ?? 0;
              return (
                <div
                  key={p.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10"
                >
                  <div
                    className={`flex h-44 items-center justify-center bg-gradient-to-br ${p.accent} text-7xl`}
                  >
                    <span className="transition-transform duration-300 group-hover:scale-110">
                      {p.emoji}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-saffron-600">
                      {loc(p.category)}
                    </p>
                    <h3 className="mt-1 flex-1 text-sm font-semibold leading-snug text-maroon-800">
                      {loc(p.name)}
                    </h3>
                    <p className="mt-2 font-display text-lg font-semibold text-maroon-700">
                      {price(p.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }))
                      }
                      className={`mt-3 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                        qty > 0
                          ? "bg-tulsi-500 text-white"
                          : "bg-saffron-500 text-white hover:bg-saffron-600"
                      }`}
                    >
                      {qty > 0 ? (
                        <>
                          <CheckIcon className="h-4 w-4" />
                          {t("In cart")} ({qty})
                        </>
                      ) : (
                        <>
                          <CartIcon className="h-4 w-4" />
                          {t("Add to cart")}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-10 rounded-2xl border border-dashed border-saffron-300 bg-saffron-50 px-6 py-4 text-center text-sm text-maroon-600">
            {t(
              "🚚 Free shipping across India on orders above ₹1,000 · Secure checkout · Proceeds support the Gurukul."
            )}
          </p>
        </Container>
      </Section>
    </>
  );
}

function Chip({
  children,
  active,
  onClick,
}: {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
        active
          ? "bg-saffron-500 text-white shadow-md shadow-saffron-500/30"
          : "border border-cream-300 bg-cream-50 text-maroon-700 hover:border-saffron-300"
      }`}
    >
      {children}
    </button>
  );
}
