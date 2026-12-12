import Link from "next/link";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Closing";
import { Container } from "../components/ui";

export const metadata = { title: "Privacidad · Ley 1581 · Approdio" };

export default function Page() {
  return (
    <>
      <Nav />
      <main className="py-24 md:py-32">
        <Container className="max-w-[760px]">
          <h1 className="display text-[clamp(2.5rem,6vw,4rem)]">Privacidad · Ley 1581</h1>
          <p className="mt-6 text-[17px] leading-[1.6] text-vino-700">Estamos terminando nuestra política de tratamiento de datos personales conforme a la Ley 1581 de 2012. Mientras tanto: nunca te pedimos contraseñas y puedes borrar tus datos con un toque. Escríbenos a hola@approdio.com.</p>
          <Link href="/" className="mt-10 inline-block text-[15px] font-semibold text-guayaba-700 underline">Volver al inicio</Link>
        </Container>
      </main>
      <Footer />
    </>
  );
}
