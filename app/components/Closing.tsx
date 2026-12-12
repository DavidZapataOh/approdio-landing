import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";
import { Container, PrimaryButton, SectionTitle } from "./ui";

const FAQ = [
  ["¿Es gratis empezar?", "Sí. Tienes 10 postulaciones gratis, sin tarjeta. Si te sirve, compras un paquete."],
  ["¿Cómo postulan por mí sin pedirme mis contraseñas?", "Nunca te las pedimos. Llenamos cada formulario con tu hoja de vida y tus respuestas. Donde la empresa exige entrar con tu cuenta, te dejamos todo listo y tú das el último toque."],
  ["¿Se renueva solo el pago?", "No. Pagas una vez, sin suscripción, y tus postulaciones duran 180 días."],
  ["¿Qué pasa si un envío falla?", "Te avisamos y no te descontamos esa postulación."],
  ["¿Venden mis datos?", "No. Tu hoja de vida y tu número son tuyos. Solo los ve la empresa a la que postulas, y si te vas, los borras con 1 toque."],
];

export function Faq() {
  return (
    <section id="preguntas" className="border-t hairline py-20 md:py-28">
      <Container className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <SectionTitle lead="Preguntas" soft="claras." />
        <div className="border-t hairline">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b hairline">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold tracking-[-0.01em] md:text-[19px]">
                {q}
                <Plus size={20} strokeWidth={1.75} className="faq-plus shrink-0 text-vino-500 transition-transform duration-200" aria-hidden />
              </summary>
              <p className="max-w-[60ch] pb-6 pr-10 text-[16px] leading-[1.55] text-vino-700">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t hairline">
      <Container className="relative z-10 flex flex-col items-center pt-20 text-center md:pt-28">
        <SectionTitle lead="La puerta está abierta." soft="Empieza con 10 gratis." stack />
        <div className="mt-8 flex flex-col items-center gap-3.5">
          <PrimaryButton href="#demo" className="min-w-[280px] text-[16px]">
            Probar 10 postulaciones gratis <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
          </PrimaryButton>
          <p className="mono text-[12.5px] text-vino-500">Empieza gratis · Sin tarjeta</p>
        </div>
      </Container>
      <div className="hero-art relative -mt-4 h-[300px] w-full md:-mt-10 md:h-auto md:aspect-[21/8]">
        <Image src="/images/door-horizon.webp" alt="Ilustración riso de una puerta abierta en un campo, con un sol coral al fondo" fill sizes="100vw" className="object-cover object-[68%_60%]" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t hairline bg-arena/70">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Image src="/brand/horizontal-lockup.svg" alt="Approdio" width={129} height={32} className="h-[28px] w-auto" />
          <p className="mt-3 text-[14px] text-vino-500">Desliza. Approdio postula.</p>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-7 gap-y-3 text-[14px] font-medium text-vino-700">
          <Link href="/privacidad" className="hover:text-vino hover:underline">Privacidad</Link>
          <Link href="/terminos" className="hover:text-vino hover:underline">Términos</Link>
          <a href="mailto:hola@approdio.com" className="hover:text-vino hover:underline">hola@approdio.com</a>
        </nav>
        <p className="mono text-[12px] text-vino-500">© 2026 Approdio</p>
      </Container>
    </footer>
  );
}
