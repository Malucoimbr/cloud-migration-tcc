import { createFileRoute } from "@tanstack/react-router";
import { App } from "../guia-app";
import guiaCss from "../guia/estilos.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guia de Suporte à Decisão — Migração para a Nuvem" },
      {
        name: "description",
        content:
          "Guia prático para escolher a estratégia de migração de aplicações para a nuvem em PMEs.",
      },
      { property: "og:title", content: "Guia de Suporte à Decisão — Migração para a Nuvem" },
      {
        property: "og:description",
        content:
          "Guia prático para escolher a estratégia de migração de aplicações para a nuvem em PMEs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: guiaCss },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="guia">
      <App />
    </div>
  );
}
