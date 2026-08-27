import { Area, Card, Field, TextInput } from "../components/Fields";
import { useCms } from "../lib/cms";

export function Texts() {
  const { content, setContent } = useCms();
  const set = <K extends keyof typeof content>(key: K, value: (typeof content)[K]) =>
    setContent({ ...content, [key]: value });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold text-gray-900">Textos do site</h1>
        <p className="mt-1 text-[13px] text-gray-500">
          Use quebra de linha para títulos em mais de uma linha.
        </p>
      </div>

      <Card title="Marca">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Field label="Nome">
            <TextInput
              value={content.brand.name}
              onChange={(v) => set("brand", { ...content.brand, name: v })}
            />
          </Field>
          <Field label="Acento">
            <TextInput
              value={content.brand.accent}
              onChange={(v) => set("brand", { ...content.brand, accent: v })}
            />
          </Field>
          <Field label="Tagline">
            <TextInput
              value={content.brand.tagline}
              onChange={(v) => set("brand", { ...content.brand, tagline: v })}
            />
          </Field>
        </div>
      </Card>

      <Card title="Hero">
        <div className="grid grid-cols-1 gap-3">
          <Field label="Selo">
            <TextInput
              value={content.hero.badge}
              onChange={(v) => set("hero", { ...content.hero, badge: v })}
            />
          </Field>
          <Field label="Título">
            <Area
              rows={3}
              value={content.hero.title}
              onChange={(v) => set("hero", { ...content.hero, title: v })}
            />
          </Field>
          <Field label="Subtítulo">
            <Area
              value={content.hero.subtitle}
              onChange={(v) => set("hero", { ...content.hero, subtitle: v })}
            />
          </Field>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Field label="Botão">
              <TextInput
                value={content.hero.cta}
                onChange={(v) => set("hero", { ...content.hero, cta: v })}
              />
            </Field>
            <Field label="Nota flutuante">
              <TextInput
                value={content.hero.note}
                onChange={(v) => set("hero", { ...content.hero, note: v })}
              />
            </Field>
            <Field label="Tempo médio">
              <TextInput
                value={content.hero.avgTime}
                onChange={(v) => set("hero", { ...content.hero, avgTime: v })}
              />
            </Field>
          </div>
        </div>
      </Card>

      <Card title="Sobre">
        <div className="grid grid-cols-1 gap-3">
          <Field label="Título">
            <Area
              rows={2}
              value={content.about.title}
              onChange={(v) => set("about", { ...content.about, title: v })}
            />
          </Field>
          <Field label="Missão">
            <Area
              value={content.about.mission}
              onChange={(v) => set("about", { ...content.about, mission: v })}
            />
          </Field>
          <Field label="Visão">
            <Area
              value={content.about.vision}
              onChange={(v) => set("about", { ...content.about, vision: v })}
            />
          </Field>
        </div>
      </Card>

      <Card title="Serviços (cabeçalho)">
        <Field label="Título da seção">
          <Area
            rows={2}
            value={content.services.title}
            onChange={(v) => set("services", { ...content.services, title: v })}
          />
        </Field>
        <Field label="Introdução" className="mt-3">
          <Area
            value={content.services.intro}
            onChange={(v) => set("services", { ...content.services, intro: v })}
          />
        </Field>
      </Card>
    </div>
  );
}
