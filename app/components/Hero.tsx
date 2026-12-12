import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Container, PrimaryButton } from "./ui";

export function Hero() {
  return (
    <section id="empezar" className="relative overflow-hidden">
      <Container className="relative z-10 flex flex-col items-center pt-12 text-center md:pt-16">
        <h1 className="display max-w-[15ch] text-[clamp(2.9rem,7vw,5.75rem)] md:max-w-none">
          <span className="md:block">Tú apruebas.</span> <span className="tenue">Approdio postula por ti.</span>
        </h1>
        <p className="mt-5 max-w-[34ch] text-balance text-[17px] md:max-w-[52ch] leading-[1.55] text-vino-700 md:mt-6 md:text-[19px]">
          Postula a decenas de vacantes de Colombia en minutos, sin llenar el mismo formulario mil veces.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3.5">
          <PrimaryButton href="#demo" className="min-w-[280px] text-[16px]">
            Probar 10 postulaciones gratis <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
          </PrimaryButton>
          <p className="mono text-[12.5px] text-vino-500">Empieza gratis · Sin tarjeta</p>
        </div>
      </Container>

      {/* Escena editorial Higgsfield + UI real flotando */}
      <div className="relative mt-6 md:-mt-28">
        <div className="hero-art relative h-[560px] w-full sm:h-[600px] md:h-auto md:aspect-[16/7.4]">
          <Image
            src="/images/hero-editorial.webp"
            alt="Ilustración riso de una bahía del Caribe colombiano con un muelle y un sol coral sobre el horizonte"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_80%] md:object-[50%_86%]"
          />
        </div>

        <Container className="pointer-events-none absolute inset-0">
          <div className="relative h-full">
            {/* Tarjeta de vacante */}
            <article
              aria-label="Ejemplo de vacante en Approdio"
              className="float-slow pointer-events-auto absolute left-0 top-[3%] w-[min(300px,76vw)] rounded-[20px] border hairline bg-hueso p-4 text-left shadow-[var(--shadow-e2)] sm:left-2 md:left-[1%] md:top-[36%] md:w-[330px] md:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="mono text-[11px] uppercase tracking-[0.06em] text-vino-500">Andina Distribuciones</span>
                <span className="mono rounded-full bg-arena px-2 py-0.5 text-[11px] text-vino-700">92% afín</span>
              </div>
              <h3 className="mt-2 text-[18px] font-semibold leading-tight tracking-[-0.01em] md:text-[19px]">Ejecutivo Comercial B2B</h3>
              <p className="mono mt-1 text-[12.5px] text-vino-700">Bogotá · Híbrido</p>
              <p className="mono mt-3 text-[20px] font-medium tracking-[-0.02em] md:text-[22px]">COP 3.800.000<span className="text-[12px] text-vino-500"> /mes</span></p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {["4 años en B2B", "Manejas CRM", "Vives en Bogotá"].map((c) => (
                  <li key={c} className="inline-flex items-center gap-1 rounded-[8px] bg-arena px-2 py-1 text-[12px] font-medium text-vino-700">
                    <Check size={13} strokeWidth={2} className="text-exito" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </article>

            {/* Chip de envío */}
            <div className="float-slower pointer-events-auto absolute bottom-[7%] right-0 flex items-center gap-3 rounded-full border hairline bg-hueso py-2.5 pl-4 pr-5 shadow-[var(--shadow-e2)] sm:right-2 md:bottom-auto md:right-[2%] md:top-[40%]">
              <span className="aviso beat" aria-hidden />
              <span className="text-left text-[13.5px] font-semibold leading-tight md:text-[14.5px]">
                Postulación enviada
                <span className="block text-[12px] font-medium text-vino-500 md:inline md:text-[13px]"><span className="hidden md:inline"> · </span>adaptada a esta vacante</span>
              </span>
              <span className="mono hidden text-[12px] text-vino-500 sm:inline">9:41 a. m.</span>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
