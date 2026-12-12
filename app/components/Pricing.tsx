"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container, SectionTitle } from "./ui";

type Pack = { id: string; name: string; apps: number; price: number; best?: boolean };
const PACKS: Pack[] = [
  { id: "free", name: "Gratis", apps: 10, price: 0 },
  { id: "p50", name: "Pack 50", apps: 50, price: 19900 },
  { id: "p150", name: "Pack 150", apps: 150, price: 39900, best: true },
  { id: "p400", name: "Pack 400", apps: 400, price: 69900 },
];

const cop = (n: number) => "COP " + new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(n);

export function Pricing() {
  const [sel, setSel] = useState<string>("p150");
  const pack = PACKS.find((p) => p.id === sel)!;
  const unit = pack.price ? Math.round(pack.price / pack.apps) : 0;

  return (
    <section id="precios" className="py-20 md:py-32">
      <Container>
        <SectionTitle lead="Pagas una vez." soft="Usas cuando quieras." className="max-w-[13ch]" />
        <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.55] text-vino-700">Sin suscripción ni cobros automáticos. Pagas con Nequi, PSE, Daviplata o tarjeta.</p>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-[1.15fr_1fr] md:gap-10">
          <fieldset>
            <legend className="sr-only">Elige un paquete</legend>
            <div className="grid grid-cols-2 gap-3">
              {PACKS.map((p) => {
                const on = p.id === sel;
                return (
                  <label
                    key={p.id}
                    className={
                      "relative flex min-h-[132px] cursor-pointer flex-col justify-between rounded-[20px] border p-4 transition-[border-color,background-color] duration-200 md:min-h-[156px] md:p-6 " +
                      (on ? "border-vino bg-hueso" : "hairline bg-arena/70 hover:border-vino/40")
                    }
                  >
                    <input type="radio" name="pack" value={p.id} checked={on} onChange={() => setSel(p.id)} className="sr-only" />
                    <span className="flex items-start justify-between gap-2">
                      <span className="text-[15px] font-semibold">{p.name}</span>
                      {on ? (
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-vino text-hueso"><Check size={12} strokeWidth={2.5} aria-hidden /></span>
                      ) : (
                        <span className="h-5 w-5 rounded-full border-[1.5px] border-vino/25" aria-hidden />
                      )}
                    </span>
                    <span>
                      {p.best && <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-guayaba-100 px-2 py-0.5 text-[11.5px] font-semibold text-vino"><span className="h-1.5 w-1.5 rounded-full bg-guayaba" aria-hidden />Más elegido</span>}
                      <span className="mono block text-[22px] font-medium tracking-[-0.03em] md:text-[26px]">{p.price ? cop(p.price) : "COP 0"}</span>
                      <span className="mono block text-[12.5px] text-vino-500">{p.apps} postulaciones</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-col rounded-[28px] border hairline bg-arena p-6 md:p-9" aria-live="polite">
            <p className="text-[15px] font-medium text-vino-700">Pagas</p>
            <p className="mono mt-1 text-[40px] font-medium leading-none tracking-[-0.04em] md:text-[52px]">{pack.price ? cop(pack.price) : "COP 0"}</p>
            <dl className="mt-7 divide-y divide-[color-mix(in_oklch,var(--color-vino)_10%,transparent)] border-y hairline text-[14.5px]">
              <div className="flex justify-between py-3"><dt className="text-vino-500">Recibes</dt><dd className="mono">{pack.apps} postulaciones</dd></div>
              <div className="flex justify-between py-3"><dt className="text-vino-500">Cada una</dt><dd className="mono">{unit ? cop(unit) : "Gratis"}</dd></div>
              <div className="flex justify-between py-3"><dt className="text-vino-500">Vigencia</dt><dd className="mono">180 días</dd></div>
            </dl>
            <Link
              href="#empezar"
              className="mt-7 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-[12px] bg-guayaba px-4 text-center text-[14.5px] md:px-5 md:text-[15.5px] font-semibold text-vino transition-colors duration-200 hover:bg-guayaba-700 hover:text-hueso"
            >
              {pack.price ? "Pagar " + cop(pack.price) + " con Nequi o PSE" : "Empezar gratis, sin tarjeta"}
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
            </Link>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Medios de pago">
              {["Nequi", "PSE", "Daviplata", "Tarjeta"].map((m) => (
                <li key={m} className="mono rounded-[8px] border hairline bg-hueso px-2.5 py-1 text-[12px] text-vino-700">{m}</li>
              ))}
            </ul>
            <p className="mt-4 text-[13.5px] leading-[1.5] text-vino-500">Pago único: no se renueva solo. Si un envío falla, no te lo descontamos.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
