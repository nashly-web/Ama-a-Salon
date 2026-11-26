import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { categoriesFromOdoo, priceLabel } from "@/lib/services";
import { rd } from "@/lib/nails";
import { ScanLine } from "lucide-react";
import { useOdooCatalog } from "@/lib/odoo-catalog";
import { OdooConnection } from "@/components/OdooConnection";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios y precios — Amaïa Beauty Studio" },
      { name: "description", content: "Tarifas de manos, pies, extensiones, arte y cabello en RD$." },
      { property: "og:title", content: "Servicios y precios — Amaïa" },
      { property: "og:description", content: "Manos, pies, extensiones y arte de uñas con precios en RD$." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Servicios,
});

function Servicios() {
  const catalog = useOdooCatalog();
  if (catalog.isLoading || !catalog.data) {
    return <div className="min-h-screen"><SiteHeader back /><main className="mx-auto max-w-6xl px-6 py-16"><OdooConnection loading={!catalog.isError} error={catalog.error} onRetry={() => void catalog.refetch()} /></main></div>;
  }
  const categories = categoriesFromOdoo(catalog.data);
  return (
    <div className="min-h-screen">
      <SiteHeader
        back
        action={
          <>
            <Link to="/escaner" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-base">
              <ScanLine className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden /> Comenzar a escanear
            </Link>
            <Link to="/estudio" className="inline-block whitespace-nowrap rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground shadow-soft transition hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-base">Diseña tus uñas ✦</Link>
          </>
        }
      />
      <main className="mx-auto max-w-6xl px-6 pb-16">
        <h1 className="text-5xl text-primary">Servicios y precios</h1>
        <p className="mt-2 text-muted-foreground">Todo lo que ofrecemos, en un solo lugar.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {categories.map((c) => (
            <section key={c.title} className="rounded-3xl border bg-card p-6 shadow-soft">
              <h2 className="text-3xl text-primary">{c.title}</h2>
              <ul className="mt-4 divide-y">
                {c.rows.map((row, i) => (
                  <li key={`${row.name}-${i}`} className="flex items-start justify-between gap-4 py-3">
                    <div className="min-w-0"><p className="font-medium">{row.name}</p>{row.extra && <p className="whitespace-pre-line text-xs text-muted-foreground">{row.extra}</p>}</div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{priceLabel(row.price)}</span>
                      {row.list && <span className="text-xs text-muted-foreground line-through">{rd(row.list)}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
