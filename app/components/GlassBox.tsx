import Image from "next/image";
import { Check, Eye, Target, UserCheck } from "lucide-react";
import { Container, SectionTitle } from "./ui";

const fields = [
  { k: "Nombre y teléfono", src: "De tu hoja de vida", ok: true },
  { k: "Aspiración salarial", src: "Tú lo dijiste: COP 3.500.000", ok: true },
  { k: "¿Por qué esta empresa?", src: "Redactado con tu experiencia. Tú lo apruebas.", ok: true },
  { k: "¿Tienes moto propia?", src: "No lo sabemos. Te preguntamos.", ok: false },
];

const promises = [
  { icon: Target, t: "Adaptada a cada vacante.", d: "No manda la misma copia a todo lado. Ajusta tus respuestas a lo que pide cada empresa." },
  { icon: UserCheck, t: "Nunca inventa nada sobre ti.", d: "Si una vacante pregunta algo que no está en tu perfil, frena y te pregunta antes de enviar." },
  { icon: Eye, t: "Más postulaciones, cero envíos a ciegas.", d: "Ahorras horas de formularios repetitivos y nada sale sin tu visto bueno." },
];

export function GlassBox() {
  return (
    <section id="por-que" className="border-t hairline bg-arena/60 py-20 md:py-32">
      <Container>
        <SectionTitle lead="Ves todo" soft="antes de que salga." className="max-w-[12ch]" />

        <div className="mt-12 grid items-center gap-10 md:mt-16 md:grid-cols-[1.05fr_1fr] md:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] w-[86%] overflow-hidden rounded-[28px] border hairline md:w-[82%]">
              <Image src="/images/chapter-calm.webp" alt="Ilustración riso de un escritorio ordenado con hojas, una taza de café y una tarjeta con un punto coral" fill sizes="(min-width: 768px) 42vw, 86vw" className="object-cover" />
            </div>
            <div className="absolute bottom-[-6%] right-0 w-[min(340px,82%)] rounded-[20px] border hairline bg-hueso p-5 shadow-[var(--shadow-e2)] md:bottom-[8%]">
              <p className="text-[15px] font-semibold">Antes de enviar a Andina</p>
              <ul className="mt-3 space-y-3">
                {fields.map((f) => (
                  <li key={f.k} className="flex gap-2.5">
                    {f.ok ? (
                      <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-exito" aria-hidden />
                    ) : (
                      <span className="aviso mt-1 shrink-0" aria-hidden />
                    )}
                    <span>
                      <span className="block text-[14px] font-medium leading-tight">{f.k}</span>
                      <span className="mono mt-0.5 block text-[12px] leading-snug text-vino-500">{f.src}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="mt-10 divide-y divide-[color-mix(in_oklch,var(--color-vino)_12%,transparent)] border-y hairline md:mt-0">
            {promises.map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-5 py-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border hairline bg-hueso text-vino">
                  <Icon size={19} strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <p className="text-[20px] font-semibold leading-tight tracking-[-0.015em] md:text-[22px]">{t}</p>
                  <p className="mt-1.5 text-[15.5px] leading-[1.5] text-vino-700">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
