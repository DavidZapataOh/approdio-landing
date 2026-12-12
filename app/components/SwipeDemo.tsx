"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "framer-motion";
import { Check, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Container, PrimaryButton, SectionTitle } from "./ui";

type Job = {
  id: string;
  company: string;
  title: string;
  place: string;
  salary: string;
  match: number;
  reasons: string[];
  channel: "directo" | "toque";
  channelLabel: string;
};

const JOBS: Job[] = [
  { id: "ap-01", company: "Andina Distribuciones", title: "Ejecutivo Comercial B2B", place: "Bogotá · Híbrido", salary: "3.800.000", match: 92, reasons: ["4 años en B2B", "Manejas CRM", "Vives en Bogotá"], channel: "directo", channelLabel: "Página de la empresa · postula solo" },
  { id: "ap-02", company: "Contact Center Aburrá", title: "Agente BPO Bilingüe", place: "Medellín · Presencial", salary: "3.200.000", match: 88, reasons: ["Inglés B2", "El turno que pediste", "Servicio al cliente"], channel: "directo", channelLabel: "Magneto · postula solo" },
  { id: "ap-03", company: "Estudio Pacífico", title: "Desarrollador Frontend", place: "Remoto · Colombia", salary: "6.500.000", match: 90, reasons: ["React y TypeScript", "100 % remoto", "Acepta Colombia"], channel: "toque", channelLabel: "LinkedIn · listo en 1 toque" },
];

type Receipt = { job: Job; time: string };

function bogotaTime() {
  return new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit", timeZone: "America/Bogota" }).format(new Date());
}

function Card({ job, onDecide, isTop, depth, command }: { job: Job; onDecide: (dir: 1 | -1) => void; isTop: boolean; depth: number; command: { dir: 1 | -1; key: number } | null }) {
  const x = useMotionValue(0);
  const reduce = useReducedMotion();
  const rotate = useTransform(x, [-260, 0, 260], [-15, 0, 15]);
  const yes = useTransform(x, [30, 120], [0, 1]);
  const no = useTransform(x, [-120, -30], [1, 0]);

  const fly = useCallback(
    (dir: 1 | -1) => {
      const w = typeof window !== "undefined" ? window.innerWidth : 800;
      animate(x, dir * w * 0.9, { duration: reduce ? 0.12 : 0.28, ease: [0.16, 1, 0.3, 1] }).then(() => onDecide(dir));
    },
    [x, onDecide, reduce],
  );

  useEffect(() => {
    if (command && isTop) fly(command.dir);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [command?.key]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const card = 340;
    if (info.offset.x > card * 0.35 || info.velocity.x > 600) fly(1);
    else if (info.offset.x < -card * 0.35 || info.velocity.x < -600) fly(-1);
    else animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
  };

  return (
    <motion.article
      aria-label={job.title + ", " + job.place}
      className="absolute inset-0 flex select-none flex-col rounded-[28px] border hairline bg-hueso p-6 md:p-7"
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        zIndex: 10 - depth,
        boxShadow: isTop ? "var(--shadow-e3)" : "none",
        touchAction: "pan-y",
        cursor: isTop ? "grab" : "default",
      }}
      initial={false}
      animate={{ scale: 1 - depth * 0.04, y: depth * 14, backgroundColor: depth === 0 ? "var(--color-hueso)" : "var(--color-arena)" }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      drag={isTop ? "x" : false}
      dragElastic={0.9}
      dragMomentum={false}
      onDragEnd={isTop ? onDragEnd : undefined}
      whileDrag={{ cursor: "grabbing" }}
    >
      {isTop && (
        <>
          <motion.span style={{ opacity: yes }} className="pointer-events-none absolute right-6 top-6 inline-flex rotate-[8deg] items-center gap-2 rounded-[10px] bg-guayaba px-3 py-1.5 text-[14px] font-bold text-vino">
            <span className="h-2 w-2 rounded-full bg-vino" aria-hidden /> Postular
          </motion.span>
          <motion.span style={{ opacity: no }} className="pointer-events-none absolute left-6 top-6 -rotate-[8deg] rounded-[10px] border-[1.5px] border-vino-500 px-3 py-1.5 text-[14px] font-bold text-vino-500">
            Ahora no
          </motion.span>
        </>
      )}
      <div className="flex items-center justify-between">
        <span className="mono text-[11.5px] uppercase tracking-[0.06em] text-vino-500">{job.company}</span>
        <span className="mono rounded-full bg-arena px-2.5 py-1 text-[12px] text-vino-700">{job.match}% afín</span>
      </div>
      <h3 className="mt-8 text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[28px]">{job.title}</h3>
      <p className="mono mt-2 text-[13.5px] text-vino-700">{job.place}</p>
      <p className="mono mt-6 text-[30px] font-medium tracking-[-0.03em] md:text-[34px]">
        <span className="text-[16px] text-vino-500">COP </span>{job.salary}<span className="text-[14px] text-vino-500"> /mes</span>
      </p>
      <div className="mt-auto">
        <p className="text-[13px] font-medium text-vino-500">Por qué encajas</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {job.reasons.map((r) => (
            <li key={r} className="inline-flex items-center gap-1 rounded-[8px] bg-arena px-2.5 py-1.5 text-[13px] font-medium text-vino-700">
              <Check size={14} strokeWidth={2} className="text-exito" aria-hidden />
              {r}
            </li>
          ))}
        </ul>
        <p className="mono mt-4 border-t hairline pt-3 text-[12px] text-vino-500">{job.channelLabel}</p>
      </div>
    </motion.article>
  );
}

export function SwipeDemo() {
  const [index, setIndex] = useState(0);
  const [credits, setCredits] = useState(10);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [flyer, setFlyer] = useState<{ dir: 1 | -1; key: number } | null>(null);

  const decide = useCallback(
    (dir: 1 | -1) => {
      const job = JOBS[index];
      setFlyer(null);
      setIndex((i) => i + 1);
      if (dir === 1 && job) {
        setCredits((c) => Math.max(0, c - 1));
        setReceipt({ job, time: bogotaTime() });
      }
    },
    [index],
  );

  const tap = (dir: 1 | -1) => setFlyer({ dir, key: Date.now() });

  const reset = () => {
    setIndex(0);
    setCredits(10);
    setReceipt(null);
  };

  const remaining = JOBS.slice(index);
  const done = remaining.length === 0;

  return (
    <section id="demo" className="border-t hairline bg-arena/60 py-20 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle lead="Pruébalo aquí." soft="Desliza a la derecha." className="max-w-[13ch]" />
          <div className="flex items-center gap-3">
            <p className="mono text-[13px] text-vino-700" aria-live="polite">
              <span className="text-vino">{credits}</span> de 10 gratis
            </p>
          </div>
        </div>

        <div className="mt-12 grid items-start gap-10 md:mt-16 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] md:gap-16 lg:gap-24">
          {/* Mazo */}
          <div>
            <div className="relative mx-auto h-[452px] w-full max-w-[400px] md:mx-0">
              {done ? (
                <div className="absolute inset-0 flex flex-col items-start justify-center rounded-[28px] border border-dashed border-arena-300 bg-hueso p-7">
                  <span className="aviso beat" aria-hidden />
                  <p className="mt-5 text-[26px] font-light leading-[1.15] tracking-[-0.02em]">
                    Así de simple. <span className="tenue">Tus vacantes reales te esperan.</span>
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <PrimaryButton href="#precios">Empezar con 10 gratis</PrimaryButton>
                    <button onClick={reset} className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-3 text-[14px] font-semibold text-vino-700 hover:text-vino">
                      <RotateCcw size={16} strokeWidth={1.75} aria-hidden /> Repetir
                    </button>
                  </div>
                </div>
              ) : (
                remaining
                  .slice(0, 3)
                  .reverse()
                  .map((job) => {
                    const depth = remaining.indexOf(job);
                    return <Card key={job.id} job={job} depth={depth} isTop={depth === 0} onDecide={decide} command={depth === 0 ? flyer : null} />;
                  })
              )}
            </div>
            {!done && (
              <div className="mx-auto mt-8 flex max-w-[400px] items-center justify-center gap-5 md:mx-0">
                <button
                  onClick={() => tap(-1)}
                  aria-label="Ahora no"
                  className="grid h-14 w-14 place-items-center rounded-full border-[1.5px] border-vino/20 bg-hueso text-vino-700 transition-[transform,border-color] duration-200 hover:border-vino/50 active:scale-95"
                >
                  <X size={22} strokeWidth={1.75} aria-hidden />
                </button>
                <button
                  onClick={() => tap(1)}
                  className="inline-flex h-14 items-center gap-2.5 rounded-full bg-guayaba px-7 text-[15px] font-semibold text-vino transition-[transform,background-color,color] duration-200 hover:bg-guayaba-700 hover:text-hueso active:scale-95"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-vino" aria-hidden /> Postular
                </button>
              </div>
            )}
          </div>

          {/* Resultado en vivo */}
          <div className="md:pt-2" aria-live="polite">
            <AnimatePresence mode="wait">
              {receipt ? (
                <motion.div
                  key={receipt.job.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[20px] border border-arena-300 bg-hueso p-6 md:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="aviso beat" aria-hidden />
                    <p className="text-[19px] font-semibold tracking-[-0.01em]">
                      {receipt.job.channel === "directo" ? "Listo. Quedó enviada." : "Formulario listo: solo te falta 1 toque para enviarla."}
                    </p>
                  </div>
                  <dl className="mt-6 divide-y divide-[color-mix(in_oklch,var(--color-vino)_10%,transparent)] border-y hairline text-[14px]">
                    <Row k="Cargo" v={receipt.job.title} plain />
                    <Row k="Empresa" v={receipt.job.company} plain />
                    <Row k="Salario" v={"COP " + receipt.job.salary + " /mes"} />
                    <Row k="Hora (Bogotá)" v={receipt.time} />
                  </dl>
                  <ul className="mt-5 space-y-2.5 text-[14.5px] text-vino-700">
                    <li className="flex items-start gap-2.5"><Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-exito" aria-hidden />Hoja de vida y respuestas adaptadas a esta vacante</li>
                    <li className="flex items-start gap-2.5"><Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-exito" aria-hidden />{receipt.job.channel === "directo" ? "Captura de envío guardada" : "Guardamos la captura cuando la envíes"}</li>
                  </ul>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-[20px] border border-dashed border-arena-300 p-6 md:p-8">
                  <p className="text-[19px] font-light leading-[1.35] tracking-[-0.01em] text-vino-700">
                    Aquí aparece tu postulación <span className="tenue">con cargo, empresa, hora y captura de envío.</span>
                  </p>
                  <div className="mt-6 space-y-2.5" aria-hidden>
                    {[78, 56, 64].map((w) => (
                      <div key={w} className="h-3 rounded-full bg-arena" style={{ width: w + "%" }} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-5 text-[13.5px] text-vino-500">Si un envío falla, te devolvemos el crédito.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Row({ k, v, plain }: { k: string; v: string; plain?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt className="text-vino-500">{k}</dt>
      <dd className={plain ? "font-medium text-vino" : "mono text-vino"}>{v}</dd>
    </div>
  );
}

