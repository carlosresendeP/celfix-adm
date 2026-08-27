import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitText";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Counter } from "@/components/motion/Counter";
import { useSiteContent } from "@/site/SiteContentContext";
import { scrollToId } from "@/lib/useSmoothScroll";

const stats = [
  { value: 12, suffix: "+", label: "Anos de bancada e\nespecialização técnica." },
  { value: 150, suffix: "K+", label: "Aparelhos reparados\ncom laudo e garantia." },
  { value: 98, suffix: "%", label: "Clientes satisfeitos\nna pesquisa pós-reparo." },
  { value: 40, suffix: "min", label: "Tempo médio de\ntroca de tela na loja." },
];

function Pillar({
  icon,
  title,
  text,
  delay = 0,
}: {
  icon: IconName;
  title: string;
  text: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="group grid grid-cols-1 gap-4 sm:grid-cols-[150px_minmax(0,1fr)]"
    >
      <div>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-lime-400 text-ink-900 transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-105">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        <h3 className="mt-3.5 font-display text-[15px] font-bold text-ink-900">
          {title}
        </h3>
      </div>
      <p className="text-[12.5px] leading-[1.9] text-ink-900/55">{text}</p>
    </Reveal>
  );
}

export function About() {
  const { about } = useSiteContent();
  return (
    <section id="sobre" className="relative bg-paper py-16 sm:py-24">
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* left column */}
          <div className="order-2 flex flex-col gap-9 lg:order-1">
            <ImageReveal
              src={about.image}
              alt="Equipe analisando a placa de um smartphone"
              className="rounded-[22px] ring-1 ring-inset ring-ink-900/8"
              imgClassName="h-[250px] sm:h-[300px]"
            />
            <Pillar icon="eye" title={about.visionTitle} text={about.vision} />
          </div>

          {/* right column */}
          <div className="order-1 flex flex-col gap-7 lg:order-2">
            <Reveal>
              <Badge>{about.badge}</Badge>
            </Reveal>

            <SplitLines
              as="h2"
              text={about.title}
              className="font-display text-[31px] font-extrabold leading-[1.12] text-ink-900 sm:text-[40px]"
            />

            <Pillar
              icon="target"
              title={about.missionTitle}
              delay={0.08}
              text={about.mission}
            />

            <Reveal delay={0.16}>
              <div className="flex flex-col items-start gap-3 rounded-[26px] bg-ink-900 p-2.5 pl-5 sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
                <p className="flex items-start gap-2.5 py-1.5 text-[12px] leading-[1.65] text-white/75 sm:py-0">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-lime-400 text-ink-900">
                    <Icon name="checkLine" className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  {about.cta}
                </p>
                <Button
                  variant="lime"
                  size="sm"
                  href="#servicos"
                  className="shrink-0"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("#servicos");
                  }}
                >
                  Saiba Mais
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* stats row */}
        <Stagger
          selector="[data-stat]"
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-11 border-t border-ink-900/8 pt-11 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} data-stat className="group relative pt-5">
              <span className="absolute left-0 top-0 h-[3px] w-14 rounded-full bg-lime-400 transition-all duration-500 ease-out group-hover:w-full" />
              <p className="flex items-start font-display text-[38px] font-extrabold leading-none text-ink-900 sm:text-[44px]">
                <Counter value={s.value} />
                <span className="ml-1 text-lime-500">{s.suffix}</span>
              </p>
              <p className="mt-3 whitespace-pre-line text-[11.5px] leading-[1.75] text-ink-900/50">
                {s.label}
              </p>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
