import { Check, PenLine } from "lucide-react";
import type { ReactNode } from "react";
import { Container, SectionTitle } from "./ui";

function Chapter({ n, title, soft, line, visual, flip }: { n: string; title: string; soft: string; line: string; visual: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-10 border-t hairline py-16 md:grid-cols-2 md:gap-20 md:py-24">
      <div className={flip ? "md:order-2" : ""}>
        <p className="mono text-[13px] text-vino-500" aria-hidden>{n} / 03</p>
        <h3 className="display mt-4 text-[clamp(2rem,3.8vw,3.25rem)]">
          {title} <span className="tenue">{soft}</span>
        </h3>
        <p className="mt-5 max-w-[40ch] text-[17px] leading-[1.55] text-vino-700">{line}</p>
      </div>
      <div className={"relative " + (flip ? "md:order-1" : "")}>{visual}</div>
    </div>
  );
}

const panel = "relative rounded-[28px] border hairline bg-arena p-5 md:p-10";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-32">
      <Container>
        <SectionTitle lead="Tres pasos." soft="Ningún formulario largo." className="max-w-[14ch]" />
        <div className="mt-14 md:mt-20">
          <Chapter
            n="01"
            title="Tu perfil"
            soft="en 3 minutos."
            line="Subes tu hoja de vida una vez y ves solo vacantes que encajan con tu perfil, tu ciudad y tu salario."
            visual={
              <div className={panel}>
                <div className="rounded-[20px] border hairline bg-hueso p-5 md:p-6">
                  <p className="text-[15px] font-semibold">Lo que entendí de ti</p>
                  <ul className="mt-4 divide-y divide-[color-mix(in_oklch,var(--color-vino)_10%,transparent)]">
                    {[
                      ["Experiencia", "Comercial B2B · 6 años"],
                      ["Ciudad", "Medellín o remoto"],
                      ["Aspiración", "COP 3.500.000"],
                      ["Inglés", "Intermedio (B1)"],
                    ].map(([k, v]) => (
                      <li key={k} className="flex items-center justify-between gap-3 py-3 text-[14px]">
                        <span className="text-vino-500">{k}</span>
                        <span className="mono flex items-center gap-2 text-right text-vino">
                          {v} <PenLine size={14} strokeWidth={1.75} className="text-vino-500" aria-hidden />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[13px] text-vino-500">¿Algo no cuadra? Lo corriges con un toque.</p>
                </div>
              </div>
            }
          />
          <Chapter
            n="02"
            flip
            title="Deslizas."
            soft="Nosotros postulamos."
            line="Lo que antes te tomaba una tarde llenando formularios, ahora son minutos."
            visual={
              <div className={panel}>
                <ul className="space-y-2.5">
                  {[
                    ["Página de la empresa", "Postula solo", true],
                    ["Magneto", "Postula solo", true],
                    ["Computrabajo", "Listo en 1 toque", false],
                    ["Elempleo", "Listo en 1 toque", false],
                    ["LinkedIn", "Listo en 1 toque", false],
                  ].map(([k, v, auto]) => (
                    <li key={k as string} className="flex items-center justify-between gap-3 rounded-[14px] border hairline bg-hueso px-4 py-3.5 md:px-5">
                      <span className="text-[15px] font-medium">{k}</span>
                      <span className={"mono inline-flex items-center gap-2 text-[12.5px] " + (auto ? "text-vino" : "text-vino-500")}>
                        {auto ? <span className="aviso" aria-hidden /> : <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-vino-500" aria-hidden />}
                        {v}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
          <Chapter
            n="03"
            title="Todo en un lugar."
            soft="Sin perderte."
            line="Sabes a qué postulaste y qué empresas avanzan, sin saltar de portal en portal."
            visual={
              <div className={panel}>
                <div className="mx-auto max-w-[360px] rounded-[24px] border hairline bg-hueso p-5">
                  <p className="text-[15px] font-semibold">Mis postulaciones</p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      ["24", "Enviadas"],
                      ["9", "Vistas"],
                      ["2", "Entrevistas"],
                    ].map(([n, l], i) => (
                      <div key={l} className="rounded-[14px] bg-arena px-3 py-3">
                        <p className="mono flex items-center gap-1.5 text-[28px] font-medium leading-none tracking-[-0.03em]">
                          {n}
                          {i === 2 && <span className="aviso beat" aria-label="Novedad" />}
                        </p>
                        <p className="mt-1.5 text-[12px] font-medium text-vino-500">{l}</p>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-4 divide-y divide-[color-mix(in_oklch,var(--color-vino)_10%,transparent)] text-[14px]">
                    {[
                      ["Analista Comercial", "Entrevista", "guayaba"],
                      ["Ejecutivo de Cuenta", "Vista", "vino"],
                      ["Asesor Senior", "En proceso", "vino"],
                      ["Key Account Jr.", "Enviada", "muted"],
                      ["Coordinador Ventas", "Cerrada", "muted"],
                    ].map(([t, st, tone]) => (
                      <li key={t} className="flex items-center justify-between gap-3 py-2.5">
                        <span className="font-medium">{t}</span>
                        <span className={"mono inline-flex items-center gap-1.5 text-[12px] " + (tone === "muted" ? "text-vino-500" : "text-vino")}>
                          {tone === "guayaba" ? <span className="h-2 w-2 rounded-full bg-guayaba" /> : tone === "vino" ? <Check size={13} strokeWidth={2} className="text-exito" aria-hidden /> : null}
                          {st}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            }
          />
        </div>
      </Container>
    </section>
  );
}
