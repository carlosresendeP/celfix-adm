import { Card, OrangeBtn } from "../components/Fields";
import { useCms } from "../lib/cms";
import { useAuth } from "../lib/auth";
import type { AdminPage } from "../types";

export function Dashboard({ onPage }: { onPage: (p: AdminPage) => void }) {
  const { content, lastSaved, dirty, reset } = useCms();
  const { user } = useAuth();

  const cards = [
    { label: "Serviços", value: content.services.items.length, page: "servicos" as const },
    { label: "Depoimentos", value: content.testimonials.items.length, page: "depoimentos" as const },
    { label: "Perguntas FAQ", value: content.faq.items.length, page: "faq" as const },
    { label: "Planos", value: content.pricing.plans.length, page: "planos" as const },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-bold tracking-tight text-gray-900">
          Olá, {user?.name || "Administrador"}
        </h1>
        <p className="mt-1 text-[13.5px] text-gray-500">
          Logado como {user?.email}. {dirty ? "Há alterações locais para publicar." : "Tudo sincronizado."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => onPage(c.page)}
            className="rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
          >
            <p className="text-[12px] font-medium text-gray-500">{c.label}</p>
            <p className="mt-2 text-[32px] font-bold leading-none text-gray-900">{c.value}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card title="Identidade do site" className="lg:col-span-2">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Marca</dt>
              <dd className="mt-1 text-[15px] font-semibold">
                {content.brand.name}
                <span className="text-orange-500">{content.brand.accent}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Última edição</dt>
              <dd className="mt-1 text-[14px] text-gray-700">
                {lastSaved ? new Date(lastSaved).toLocaleString("pt-BR") : "—"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Headline</dt>
              <dd className="mt-1 whitespace-pre-line text-[14px] text-gray-700">{content.hero.title}</dd>
            </div>
          </dl>
        </Card>

        <Card title="Atalhos">
          <div className="flex flex-col gap-2">
            <OrangeBtn onClick={() => onPage("textos")} className="w-full">
              Editar textos
            </OrangeBtn>
            <OrangeBtn ghost onClick={() => onPage("imagens")} className="w-full">
              Trocar imagens
            </OrangeBtn>
            <OrangeBtn ghost onClick={() => onPage("cores")} className="w-full">
              Paleta de cores
            </OrangeBtn>
            <OrangeBtn ghost onClick={reset} className="w-full">
              Restaurar original
            </OrangeBtn>
          </div>
        </Card>
      </div>
    </div>
  );
}
