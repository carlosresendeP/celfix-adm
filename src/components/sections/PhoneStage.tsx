import celAberto from "@/assets/cel-aberto.png";
import celFechado from "@/assets/cel-fechado.png";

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
          <img
            src={celAberto}
            alt="Interior de um smartphone em reparo"
            className="w-[230px] drop-shadow-[0_30px_60px_-18px_rgba(0,0,0,0.65)] sm:w-[255px]"
          />
        </div>
      </div>

      {/* front phone */}
      <div className="absolute left-[4%] top-0 z-10 -rotate-[18deg] sm:left-[6%]">
        <div data-phone="front" className="will-change-transform">
          <img
            src={celFechado}
            alt="Smartphone pronto após o reparo"
            className="w-[300px] drop-shadow-[0_30px_60px_-18px_rgba(0,0,0,0.65)] sm:w-[340px]"
          />
        </div>
      </div>
    </div>
  );
}
