import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={"mx-auto w-full max-w-[1240px] px-5 md:px-10 " + className}>{children}</div>;
}

export function PrimaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={
        "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] bg-guayaba px-6 text-[15px] font-semibold text-vino transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-expo)] hover:bg-guayaba-700 hover:text-hueso active:scale-[0.98] " +
        className
      }
    >
      {children}
    </Link>
  );
}

export function SectionTitle({ lead, soft, className = "", stack = false }: { lead: string; soft?: string; className?: string; stack?: boolean }) {
  return (
    <h2 className={"display text-[clamp(2.25rem,5.2vw,4.25rem)] " + className}>
      {lead}
      {soft ? (
        <>
          {" "}
          <span className={"tenue" + (stack ? " block" : "")}>{soft}</span>
        </>
      ) : null}
    </h2>
  );
}

