import type { ReactNode } from "react";
import { Area, Card, Field, OrangeBtn, TextInput } from "../components/Fields";
import { useCms } from "../lib/cms";
import type { FaqItem, PlanItem, ServiceItem, TestimonialItem } from "../types";

export function ServicesEditor() {
  const { content, setContent } = useCms();
  const items = content.services.items;

  const update = (i: number, patch: Partial<ServiceItem>) => {
    const next = items.map((s, idx) => (idx === i ? { ...s, ...patch } : s));
    setContent({ ...content, services: { ...content.services, items: next } });
  };

  const add = () => {
    setContent({
      ...content,
      services: {
        ...content.services,
        items: [
          ...items,
          { icon: "screen", title: "Novo serviço", price: "sob consulta", text: "", img: "", tags: [] },
        ],
      },
    });
  };

  const remove = (i: number) => {
    setContent({
      ...content,
      services: { ...content.services, items: items.filter((_, idx) => idx !== i) },
    });
  };

  return (
    <ListPage title="Serviços" onAdd={add} addLabel="Novo serviço">
      {items.map((s, i) => (
        <Card
          key={i}
          title={`#${i + 1} ${s.title || "Sem título"}`}
          action={
            <button type="button" onClick={() => remove(i)} className="text-[12px] text-red-500">
              Remover
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Título">
              <TextInput value={s.title} onChange={(v) => update(i, { title: v })} />
            </Field>
            <Field label="Preço">
              <TextInput value={s.price} onChange={(v) => update(i, { price: v })} />
            </Field>
            <Field label="Ícone (screen, battery, chip…)">
              <TextInput value={s.icon} onChange={(v) => update(i, { icon: v })} />
            </Field>
            <Field label="Tags (vírgula)">
              <TextInput value={s.tags.join(", ")} onChange={(v) => update(i, { tags: splitTags(v) })} />
            </Field>
            <Field label="Descrição" className="sm:col-span-2">
              <Area rows={3} value={s.text} onChange={(v) => update(i, { text: v })} />
            </Field>
          </div>
        </Card>
      ))}
    </ListPage>
  );
}

export function TestimonialsEditor() {
  const { content, setContent } = useCms();
  const items = content.testimonials.items;

  const update = (i: number, patch: Partial<TestimonialItem>) => {
    const next = items.map((s, idx) => (idx === i ? { ...s, ...patch } : s));
    setContent({ ...content, testimonials: { ...content.testimonials, items: next } });
  };

  return (
    <ListPage
      title="Depoimentos"
      addLabel="Novo depoimento"
      onAdd={() =>
        setContent({
          ...content,
          testimonials: {
            ...content.testimonials,
            items: [...items, { name: "", role: "", text: "", avatar: "" }],
          },
        })
      }
    >
      {items.map((t, i) => (
        <Card
          key={i}
          title={t.name || `Depoimento ${i + 1}`}
          action={
            <button
              type="button"
              className="text-[12px] text-red-500"
              onClick={() =>
                setContent({
                  ...content,
                  testimonials: {
                    ...content.testimonials,
                    items: items.filter((_, idx) => idx !== i),
                  },
                })
              }
            >
              Remover
            </button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Nome">
              <TextInput value={t.name} onChange={(v) => update(i, { name: v })} />
            </Field>
            <Field label="Cargo / cidade">
              <TextInput value={t.role} onChange={(v) => update(i, { role: v })} />
            </Field>
            <Field label="Depoimento" className="sm:col-span-2">
              <Area value={t.text} onChange={(v) => update(i, { text: v })} />
            </Field>
          </div>
        </Card>
      ))}
    </ListPage>
  );
}

export function FaqEditor() {
  const { content, setContent } = useCms();
  const items = content.faq.items;
  const update = (i: number, patch: Partial<FaqItem>) => {
    const next = items.map((s, idx) => (idx === i ? { ...s, ...patch } : s));
    setContent({ ...content, faq: { ...content.faq, items: next } });
  };

  return (
    <ListPage
      title="FAQ"
      addLabel="Nova pergunta"
      onAdd={() =>
        setContent({
          ...content,
          faq: { ...content.faq, items: [...items, { q: "", a: "" }] },
        })
      }
    >
      {items.map((f, i) => (
        <Card
          key={i}
          title={f.q || `Pergunta ${i + 1}`}
          action={
            <button
              type="button"
              className="text-[12px] text-red-500"
              onClick={() =>
                setContent({
                  ...content,
                  faq: { ...content.faq, items: items.filter((_, idx) => idx !== i) },
                })
              }
            >
              Remover
            </button>
          }
        >
          <Field label="Pergunta">
            <TextInput value={f.q} onChange={(v) => update(i, { q: v })} />
          </Field>
          <Field label="Resposta" className="mt-3">
            <Area value={f.a} onChange={(v) => update(i, { a: v })} />
          </Field>
        </Card>
      ))}
    </ListPage>
  );
}

export function PlansEditor() {
  const { content, setContent } = useCms();
  const plans = content.pricing.plans;
  const update = (i: number, patch: Partial<PlanItem>) => {
    const next = plans.map((s, idx) => (idx === i ? { ...s, ...patch } : s));
    setContent({ ...content, pricing: { ...content.pricing, plans: next } });
  };

  return (
    <ListPage
      title="Planos"
      addLabel="Novo plano"
      onAdd={() =>
        setContent({
          ...content,
          pricing: {
            ...content.pricing,
            plans: [
              ...plans,
              { name: "Novo", price: "0", tagline: "", features: ["Item"], featured: false },
            ],
          },
        })
      }
    >
      {plans.map((p, i) => (
        <Card key={i} title={p.name}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Field label="Nome">
              <TextInput value={p.name} onChange={(v) => update(i, { name: v })} />
            </Field>
            <Field label="Preço (R$)">
              <TextInput value={p.price} onChange={(v) => update(i, { price: v })} />
            </Field>
            <Field label="Destaque">
              <button
                type="button"
                onClick={() => update(i, { featured: !p.featured })}
                className={`mt-0.5 w-full rounded-xl border px-3 py-2.5 text-[13px] font-semibold ${
                  p.featured
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "border-gray-200 bg-white text-gray-600"
                }`}
              >
                {p.featured ? "Plano em destaque" : "Comum"}
              </button>
            </Field>
            <Field label="Subtítulo" className="sm:col-span-3">
              <TextInput value={p.tagline} onChange={(v) => update(i, { tagline: v })} />
            </Field>
            <Field label="Itens (um por linha)" className="sm:col-span-3">
              <Area
                rows={5}
                value={p.features.join("\n")}
                onChange={(v) =>
                  update(i, { features: v.split("\n").map((x) => x.trim()).filter(Boolean) })
                }
              />
            </Field>
          </div>
        </Card>
      ))}
    </ListPage>
  );
}

export function ContactEditor() {
  const { content, setContent } = useCms();

  return (
    <div className="space-y-5">
      <h1 className="text-[24px] font-bold text-gray-900">Contato</h1>
      <Card title="Cabeçalho">
        <Field label="Título">
          <Area
            rows={2}
            value={content.contact.title}
            onChange={(v) => setContent({ ...content, contact: { ...content.contact, title: v } })}
          />
        </Field>
        <Field label="Introdução" className="mt-3">
          <Area
            value={content.contact.intro}
            onChange={(v) => setContent({ ...content, contact: { ...content.contact, intro: v } })}
          />
        </Field>
      </Card>
      {content.contact.items.map((item, i) => (
        <Card key={i} title={item.label}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Rótulo">
              <TextInput
                value={item.label}
                onChange={(v) => {
                  const items = content.contact.items.map((it, idx) =>
                    idx === i ? { ...it, label: v } : it,
                  );
                  setContent({ ...content, contact: { ...content.contact, items } });
                }}
              />
            </Field>
            <Field label="Valor">
              <Area
                rows={2}
                value={item.value}
                onChange={(v) => {
                  const items = content.contact.items.map((it, idx) =>
                    idx === i ? { ...it, value: v } : it,
                  );
                  setContent({ ...content, contact: { ...content.contact, items } });
                }}
              />
            </Field>
          </div>
        </Card>
      ))}
    </div>
  );
}

function ListPage({
  title,
  addLabel,
  onAdd,
  children,
}: {
  title: string;
  addLabel: string;
  onAdd: () => void;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-[24px] font-bold text-gray-900">{title}</h1>
        <OrangeBtn onClick={onAdd}>{addLabel}</OrangeBtn>
      </div>
      {children}
    </div>
  );
}

function splitTags(v: string) {
  return v
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}
