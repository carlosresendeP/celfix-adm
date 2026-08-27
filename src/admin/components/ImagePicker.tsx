import { useRef, useState, type RefObject } from "react";
import { Field, TextInput } from "./Fields";
import { cn } from "@/utils/cn";

type Props = {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  variant?: "wide" | "avatar";
};

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif";
const MAX_BYTES = 4 * 1024 * 1024;

async function fileToDataUrl(file: File, maxEdge: number): Promise<string> {
  if (file.size > MAX_BYTES) {
    throw new Error("A imagem deve ter no máximo 4 MB.");
  }

  const raw = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não foi possível ler o arquivo."));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });

  if (file.type === "image/gif") return raw;

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Arquivo de imagem inválido."));
    el.src = raw;
  });

  const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return raw;
  ctx.drawImage(img, 0, 0, w, h);

  const preservesAlpha = file.type === "image/png" || file.type === "image/webp";
  return preservesAlpha ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.84);
}

export function ImagePicker({ value, onChange, label = "URL", variant = "wide" }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const isAvatar = variant === "avatar";

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setErr(null);
    setBusy(true);
    try {
      const url = await fileToDataUrl(file, isAvatar ? 480 : 1600);
      onChange(url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Falha no upload.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      {isAvatar ? (
        <div className="flex items-center gap-3">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-gray-100 ring-1 ring-gray-200">
            {value ? (
              <img src={value} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="grid h-full place-items-center text-[9px] text-gray-400">Foto</span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <Fields
              value={value}
              onChange={onChange}
              label={label}
              busy={busy}
              err={err}
              inputRef={inputRef}
              onPick={pick}
            />
          </div>
        </div>
      ) : (
        <>
          <div
            className={cn(
              "group relative overflow-hidden rounded-xl bg-gray-100",
              "ring-1 ring-inset ring-gray-200",
            )}
          >
            {value ? (
              <img src={value} alt="" className="h-36 w-full object-cover" />
            ) : (
              <div className="grid h-36 place-items-center text-[12px] text-gray-400">
                Sem imagem
              </div>
            )}
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
              className="absolute inset-x-3 bottom-3 rounded-lg bg-gray-900/85 px-3 py-2 text-[12px] font-semibold text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 disabled:opacity-60"
            >
              {busy ? "Enviando…" : "Enviar arquivo"}
            </button>
          </div>
          <div className="mt-3">
            <Fields
              value={value}
              onChange={onChange}
              label={label}
              busy={busy}
              err={err}
              inputRef={inputRef}
              onPick={pick}
              showUpload
            />
          </div>
        </>
      )}
    </div>
  );
}

function Fields({
  value,
  onChange,
  label,
  busy,
  err,
  inputRef,
  onPick,
  showUpload,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  busy: boolean;
  err: string | null;
  inputRef: RefObject<HTMLInputElement | null>;
  onPick: (file: File | undefined) => void;
  showUpload?: boolean;
}) {
  return (
    <>
      <Field label={label}>
        <TextInput value={value.startsWith("data:") ? "" : value} onChange={onChange} placeholder="https://" />
      </Field>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-gray-800 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50"
        >
          {busy ? "Enviando…" : "Upload"}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-[12px] font-medium text-gray-400 hover:text-red-500"
          >
            Remover
          </button>
        )}
        {value.startsWith("data:") && (
          <span className="text-[11px] text-orange-500">Arquivo enviado</span>
        )}
        {showUpload && <span className="text-[11px] text-gray-400">JPG, PNG ou WEBP · até 4 MB</span>}
      </div>
      {err && <p className="mt-1 text-[11px] text-red-500">{err}</p>}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={(e) => onPick(e.target.files?.[0])}
      />
    </>
  );
}
