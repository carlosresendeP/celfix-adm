import type { ReactNode } from "react";


function Notch() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 top-[9px] z-20 h-[18px] w-[86px] -translate-x-1/2 rounded-full bg-black"
    />
  );
}

function StatusBar() {
  return (
    <div
      className="flex items-center justify-between px-6 pt-2.5 text-[9px] font-semibold text-ink-900/70"
    >
      <span>09:41</span>
      <span className="flex items-center gap-1">
        <span className="inline-block h-1.5 w-3 rounded-[1px] ring-1 ring-current/50">
          <span className="block h-full w-2/3 bg-current" />
        </span>
      </span>
    </div>
  );
}

function ScreenFront() {
  return (
    <div className="relative h-full overflow-hidden bg-[#f4f6f3]">
      <Notch />
      <StatusBar />

      <div className="px-3.5 pt-3">
        <div className="rounded-[18px] bg-lime-400 px-3.5 pb-3.5 pt-3 shadow-[0_10px_24px_-12px_rgba(184,232,84,0.8)]">
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold text-ink-900/55">Orçamento aprovado</p>
            <span className="rounded-full bg-ink-900/10 px-1.5 py-0.5 text-[8px] font-semibold text-ink-900">
              Hoje
            </span>
          </div>
          <p className="mt-1 font-display text-[26px] font-extrabold leading-none tracking-tight text-ink-900">
            R$ 149,00
          </p>
          <p className="mt-1 text-[8.5px] font-medium text-ink-900/55">Troca de tela · iPhone 13</p>
        </div>

        {/* sparkline card */}
        <div className="mt-2.5 rounded-[16px] bg-white p-3 shadow-[0_8px_20px_-14px_rgba(12,25,23,0.45)]">
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold text-ink-900">Status do reparo</p>
            <span className="text-[8px] font-medium text-lime-600">+12%</span>
          </div>
          <svg viewBox="0 0 180 56" className="mt-2 h-12 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-lime-400)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--color-lime-400)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 44 C18 42 24 30 40 32 C56 34 62 18 80 20 C98 22 108 10 126 14 C144 18 156 8 180 12 V56 H0 Z"
              fill="url(#sparkFill)"
            />
            <path
              d="M0 44 C18 42 24 30 40 32 C56 34 62 18 80 20 C98 22 108 10 126 14 C144 18 156 8 180 12"
              fill="none"
              stroke="#8bc42a"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="126" cy="14" r="3.2" fill="var(--color-ink-900)" />
            <circle cx="126" cy="14" r="1.5" fill="var(--color-lime-400)" />
          </svg>
          <div className="mt-1 flex justify-between text-[7.5px] font-medium text-ink-900/35">
            <span>Diagnóstico</span>
            <span>Peça</span>
            <span>Teste</span>
            <span>Pronto</span>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2">
          {[
            { k: "Técnico", v: "Ana Lima" },
            { k: "Previsão", v: "40 min" },
          ].map((c) => (
            <div
              key={c.k}
              className="rounded-[14px] bg-white px-2.5 py-2 shadow-[0_6px_16px_-12px_rgba(12,25,23,0.5)]"
            >
              <p className="text-[7.5px] font-medium uppercase tracking-wider text-ink-900/40">
                {c.k}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-ink-900">{c.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenBack() {
  return (
    <div className="relative h-full overflow-hidden bg-[#f4f6f3]">
      <Notch />
      <StatusBar />
      <div className="px-3.5 pt-4">
        <p className="text-[10px] font-semibold text-ink-900/50">Acompanhe seu pedido</p>
        <p className="mt-0.5 font-display text-[16px] font-extrabold text-ink-900">
          Reparo #4821
        </p>

        <div className="mt-3 space-y-2">
          {[
            { t: "Recebido na bancada", d: "09:12", on: true },
            { t: "Diagnóstico concluído", d: "09:28", on: true },
            { t: "Tela em instalação", d: "agora", on: true },
            { t: "Testes finais", d: "—", on: false },
          ].map((s) => (
            <div key={s.t} className="flex items-center gap-2">
              <span
                className={`grid h-4 w-4 place-items-center rounded-full ${
                  s.on ? "bg-lime-400 text-ink-900" : "bg-ink-900/10 text-transparent"
                }`}
              >
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
                  <path
                    d="M2.2 6.2 4.7 8.6 9.8 3.4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-semibold text-ink-900">{s.t}</p>
              </div>
              <span className="text-[8px] text-ink-900/40">{s.d}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-[16px] bg-lime-400 p-3">
          <p className="text-[8px] font-semibold text-ink-900/55">Previsão de entrega</p>
          <p className="font-display text-[18px] font-extrabold leading-none text-ink-900">
            10:20
          </p>
        </div>
      </div>
    </div>
  );
}

function Phone({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19] w-[210px] sm:w-[232px] ${className ?? ""}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* metallic bezel */}
      <div className="absolute inset-0 rounded-[38px] bg-gradient-to-br from-[#3a3d42] via-[#1a1c1f] to-[#0a0b0c] p-[9px] shadow-[0_30px_60px_-18px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.18)]">
        <div className="relative h-full overflow-hidden rounded-[30px] bg-black ring-1 ring-white/10">
          {children}
        </div>
        {/* side buttons */}
        <span className="absolute -left-[3px] top-[86px] h-7 w-[3px] rounded-l-full bg-[#2a2c30]" />
        <span className="absolute -left-[3px] top-[122px] h-12 w-[3px] rounded-l-full bg-[#2a2c30]" />
        <span className="absolute -right-[3px] top-[110px] h-16 w-[3px] rounded-r-full bg-[#2a2c30]" />
      </div>
    </div>
  );
}

export function PhoneStage() {
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[520px] sm:h-[520px]">
      {/* glow under devices */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,241,105,0.22),transparent_68%)] blur-2xl"
      />

      {/* back phone — rotation stays on the outer, GSAP only moves the inner */}
      <div className="absolute left-[18%] top-[8%] rotate-[18deg] sm:left-[22%]">
        <div data-phone="back" className="will-change-transform">
          <Phone>
            <ScreenBack />
          </Phone>
        </div>
      </div>

      {/* front phone */}
      <div className="absolute left-[4%] top-0 z-10 -rotate-[18deg] sm:left-[6%]">
        <div data-phone="front" className="will-change-transform">
          <Phone>
            <ScreenFront />
          </Phone>
        </div>
      </div>
    </div>
  );
}
