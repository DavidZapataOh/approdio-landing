import Link from "next/link";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Closing";
import { Container } from "../components/ui";

export const metadata = { title: "Términos · Approdio" };

export default function Page() {
  return (
    <>
      <Nav />
      <main className="py-24 md:py-32">
        <Container className="max-w-[760px]">
          <h1 className="display text-[clamp(2.5rem,6vw,4rem)]">Términos</h1>
          <p className="mt-6 text-[17px] leading-[1.6] text-vino-700">Estamos terminando los términos de uso. Resumen honesto: pagas por prepago, no hay renovación automática y los envíos fallidos no descuentan créditos. Escríbenos a hola@approdio.com.</p>
          <Link href="/" className="mt-10 inline-block text-[15px] font-semibold text-guayaba-700 underline">Volver al inicio</Link>
        </Container>
      </main>
      <Footer />
    </>
  );
}
