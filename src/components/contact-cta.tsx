import Link from "next/link";

export function ContactCta() {
  return (
    <section className="bg-lime text-cream">
      <div className="shell flex flex-col items-start justify-between gap-9 py-20 md:flex-row md:items-end">
        <div>
          <p className="eyebrow text-cream/70">Uma nova história está começando</p>
          <h2 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[.95] tracking-[-.055em] md:text-6xl">
            Boas ideias começam com boas conversas.
          </h2>
        </div>
        <Link href="/contato" className="button shrink-0 bg-ink text-cream">Vamos conversar</Link>
      </div>
    </section>
  );
}
