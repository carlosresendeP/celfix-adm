import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitText";
import { Magnetic } from "@/components/motion/Magnetic";
import { useSiteContent } from "@/site/SiteContentContext";
import { cn } from "@/utils/cn";

const DEVICES = ["iPhone", "Samsung", "Xiaomi", "Motorola", "Outro"];
const ISSUES = ["Tela", "Bateria", "Não liga", "Carga", "Câmera", "Água"];

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/35"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-full bg-white/[0.05] px-4 py-3 text-[13px] text-white outline-none ring-1 ring-inset ring-white/10 transition-all duration-300 placeholder:text-white/25 focus:bg-white/[0.09] focus:ring-lime-400/60"
      />
    </div>
  );
}

export function Contact() {
  const { contact } = useSiteContent();
  const [device, setDevice] = useState(DEVICES[0]);
  const [issues, setIssues] = useState<string[]>([ISSUES[0]]);
  const [sent, setSent] = useState(false);

  const toggleIssue = (i: string) =>
    setIssues((prev) =>
      prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i],
    );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      id="contato"
      className="noise relative overflow-hidden bg-ink-900 py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_88%_8%,rgba(200,241,105,0.1),transparent_62%)]"
      />

      <div className="shell relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <Badge tone="dark">{contact.badge}</Badge>
          </Reveal>
          <SplitLines
            as="h2"
            text={contact.title}
            className="mt-5 font-display text-[31px] font-extrabold leading-[1.12] sm:text-[42px]"
          />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[400px] text-[12.8px] leading-[1.9] text-white/45">
              {contact.intro}
            </p>
          </Reveal>

          <Stagger selector="[data-info]" className="mt-11 flex flex-col gap-5">
            {contact.items.map((info) => (
              <div key={info.label} data-info className="group flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/6 text-lime-400 ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:scale-105 group-hover:bg-lime-400 group-hover:text-ink-900">
                  <Icon name={info.icon as IconName} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/35">
                    {info.label}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-[13px] leading-[1.65] text-white/80">
                    {info.value}
                  </p>
                </div>
              </div>
            ))}
          </Stagger>
        </div>

        <Reveal delay={0.12}>
          <form
            onSubmit={submit}
            className="rounded-[26px] bg-white/[0.045] p-6 ring-1 ring-inset ring-white/10 backdrop-blur-sm sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Nome" name="nome" placeholder="Seu nome completo" />
              <Field label="WhatsApp" name="tel" type="tel" placeholder="(00) 00000-0000" />
            </div>

            <fieldset className="mt-7">
              <legend className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/35">
                Seu aparelho
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {DEVICES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDevice(d)}
                    aria-pressed={device === d}
                    className={cn(
                      "rounded-full px-4 py-2 text-[12px] font-medium transition-all duration-300",
                      device === d
                        ? "bg-lime-400 text-ink-900"
                        : "bg-white/6 text-white/60 ring-1 ring-inset ring-white/10 hover:bg-white/12 hover:text-white",
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/35">
                O que está acontecendo
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {ISSUES.map((i) => {
                  const on = issues.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleIssue(i)}
                      aria-pressed={on}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium transition-all duration-300",
                        on
                          ? "bg-lime-400/15 text-lime-300 ring-1 ring-inset ring-lime-400/45"
                          : "bg-white/[0.04] text-white/50 ring-1 ring-inset ring-white/10 hover:text-white",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-3.5 w-3.5 place-items-center rounded-full transition-colors",
                          on ? "bg-lime-400 text-ink-900" : "bg-white/10 text-transparent",
                        )}
                      >
                        <Icon name="checkLine" className="h-2 w-2" strokeWidth={3.5} />
                      </span>
                      {i}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <label
                htmlFor="msg"
                className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/35"
              >
                Detalhes
              </label>
              <textarea
                id="msg"
                rows={4}
                placeholder="Ex.: a tela trincou e o toque parou de funcionar na parte inferior."
                className="mt-2 w-full resize-none rounded-2xl bg-white/[0.05] px-4 py-3 text-[13px] text-white outline-none ring-1 ring-inset ring-white/10 transition-all duration-300 placeholder:text-white/25 focus:bg-white/[0.09] focus:ring-lime-400/60"
              />
            </div>

            <Magnetic strength={0.16} className="mt-7 block w-full">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-lime-400 py-3.5 text-[13.5px] font-semibold text-ink-900 transition-colors duration-300 hover:bg-lime-300"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-[800ms] group-hover:translate-x-full"
                />
                <span className="relative">
                  {sent ? "Pedido recebido — já vamos responder!" : "Solicitar orçamento grátis"}
                </span>
                <span className="relative grid h-7 w-7 place-items-center rounded-full bg-ink-900 text-lime-400 transition-transform duration-300 group-hover:rotate-45">
                  <Icon
                    name={sent ? "checkLine" : "arrowUpRight"}
                    className="h-3.5 w-3.5"
                    strokeWidth={2.4}
                  />
                </span>
              </motion.button>
            </Magnetic>

            <p className="mt-4 text-center text-[11px] text-white/30">
              Seus dados ficam protegidos. Sem spam e sem ligação insistente.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
