import { useState } from "react";
import { Card, OrangeBtn } from "../components/Fields";
import { ImagePicker } from "../components/ImagePicker";
import { useCms } from "../lib/cms";
import { extractDominantColors, suggestPalette } from "../lib/palette";

export function Colors() {
  const { content, setContent } = useCms();
  const [swatches, setSwatches] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const generateFromLogo = async () => {
    if (!content.brand.logo) return;
    setBusy(true);
    setErr(null);
    try {
      const extracted = await extractDominantColors(content.brand.logo, 6);
      setSwatches(extracted);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Falha ao extrair cores.");
    } finally {
      setBusy(false);
    }
  };

  const applySuggested = () => {
    if (!swatches) return;
    setContent({ ...content, colors: suggestPalette(content.colors, swatches) });
    setSwatches(null);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold text-gray-900">Cores do site</h1>
        <p className="mt-1 text-[13px] text-gray-500">
          Paleta publicada no Firebase e aplicada automaticamente no site público.
        </p>
      </div>

      <Card title="Logo da loja">
        <p className="mb-3 text-[12.5px] text-gray-500">
          Envie a logo para usá-la no site (substitui o ícone padrão) e, se quiser, gerar uma
          sugestão de paleta a partir das cores dela.
        </p>
        <ImagePicker
          value={content.brand.logo || ""}
          onChange={(logo) => setContent({ ...content, brand: { ...content.brand, logo } })}
          label="URL da logo"
        />
        {content.brand.logo && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <OrangeBtn onClick={() => void generateFromLogo()} disabled={busy}>
              {busy ? "Analisando…" : "Gerar paleta a partir da logo"}
            </OrangeBtn>
            {err && <span className="text-[12px] text-red-500">{err}</span>}
          </div>
        )}
        {swatches && (
          <div className="mt-4 rounded-xl border border-gray-100 p-3">
            <p className="mb-2 text-[12px] font-semibold text-gray-700">
              Cores encontradas na logo
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {swatches.map((hex) => (
                <span
                  key={hex}
                  title={hex}
                  className="h-8 w-8 rounded-lg border border-gray-200"
                  style={{ background: hex }}
                />
              ))}
              <OrangeBtn onClick={applySuggested} className="ml-2">
                Aplicar paleta sugerida
              </OrangeBtn>
              <button
                type="button"
                onClick={() => setSwatches(null)}
                className="text-[12px] text-gray-400 hover:text-gray-600"
              >
                Descartar
              </button>
            </div>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {content.colors.map((c, i) => (
          <Card key={c.key}>
            <div
              className="mb-4 h-20 rounded-xl border border-gray-100"
              style={{ background: c.value }}
            />
            <p className="text-[13px] font-semibold text-gray-900">{c.label}</p>
            <p className="text-[11px] text-gray-400">{c.key}</p>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="color"
                value={/^#[0-9a-fA-F]{6}$/.test(c.value) ? c.value : "#000000"}
                onChange={(e) => {
                  const colors = content.colors.map((item, idx) =>
                    idx === i ? { ...item, value: e.target.value } : item,
                  );
                  setContent({ ...content, colors });
                }}
                className="h-9 w-9 cursor-pointer rounded-lg border border-gray-200 bg-white p-0.5"
              />
              <input
                value={c.value}
                onChange={(e) => {
                  const colors = content.colors.map((item, idx) =>
                    idx === i ? { ...item, value: e.target.value } : item,
                  );
                  setContent({ ...content, colors });
                }}
                className="cm-field py-2 font-mono text-[12px]"
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
