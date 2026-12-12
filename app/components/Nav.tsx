import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b hairline bg-hueso/90 backdrop-blur-[6px]">
      <Container className="flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="Approdio, inicio" className="shrink-0">
          <Image src="/brand/horizontal-lockup.svg" alt="Approdio" width={129} height={32} priority className="h-[28px] w-auto md:h-[30px]" />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-9 text-[15px] font-medium text-vino-700 md:flex">
          <a href="#como-funciona" className="transition-colors hover:text-vino">Cómo funciona</a>
          <a href="#precios" className="transition-colors hover:text-vino">Precios</a>
          <a href="#por-que" className="transition-colors hover:text-vino">Por qué funciona</a>
        </nav>
        <Link
          href="#empezar"
          className="inline-flex min-h-[44px] items-center rounded-[12px] bg-guayaba px-4 text-[14px] font-semibold text-vino transition-colors duration-200 hover:bg-guayaba-700 hover:text-hueso md:px-5"
        >
          Empezar gratis
        </Link>
      </Container>
    </header>
  );
}
