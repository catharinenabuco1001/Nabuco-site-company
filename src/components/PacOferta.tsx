"use client";

import { CTA } from "@/components/ui/CTA";
import { PacNotice, useCtaUrl, usePromo } from "@/components/PacLaunch";
import { pacOfferPrice, textosPreco } from "@/data/pac";

// Bloco de preço do card "Recupere sua base…": o 12x em destaque, o à vista
// menor logo abaixo (mínimo 15px, com contraste) e um único botão. O total
// parcelado não aparece.
export function PacOfertaPreco() {
  const href = useCtaUrl();
  const { estado } = usePromo();
  const t = textosPreco(estado);

  return (
    <div className="mt-10 border-t border-cream/15 pt-8 text-center">
      {estado === "promo" && (
        <span className="mb-4 inline-block rounded-full bg-[#B3261E] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
          {pacOfferPrice.chip}
        </span>
      )}
      <p className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
        <span className="font-serif text-[44px] font-bold leading-none text-cream sm:text-[56px]">
          {t.parcelado}
        </span>
        <span className="text-base font-semibold text-cream/80">no cartão</span>
      </p>
      <p className="mt-3 text-[15px] leading-snug text-cream/80 sm:text-base">
        {t.riscado && (
          <>
            <s>{t.riscado}</s>{" "}
          </>
        )}
        {t.ouAvista}
      </p>
      <p className="mt-5 text-[15px] text-cream/80">{pacOfferPrice.access}</p>

      <CTA
        href={href}
        variant="primary"
        external
        className="mt-8 w-full py-4 bg-cream text-ink-900 hover:bg-gold-500 hover:text-cream-900"
      >
        Garantir minha vaga
      </CTA>
      <PacNotice className="mt-6 block rounded-2xl border border-cream/15 px-5 py-4 text-sm font-semibold text-cream" />
    </div>
  );
}

// Preço da barra fixa do celular, numa linha: "12x de R$ 36,19" em negrito e
// maior, depois "· ou R$ 349,90 à vista".
export function PacMobileBarPreco({ className }: { className?: string }) {
  const { estado } = usePromo();
  const t = textosPreco(estado);
  return (
    <p className={className}>
      <strong className="text-base font-bold">{t.parcelado}</strong>{" "}
      <span className="text-[15px] font-medium">{t.avistaCurto}</span>
    </p>
  );
}

// Qualquer texto de preço solto (bloco dos pais, FAQ, card de /produtos).
export function PacTextoPreco({
  tipo,
  className,
}: {
  tipo: "parcelado" | "ouAvista" | "faq";
  className?: string;
}) {
  const { estado } = usePromo();
  return <span className={className}>{textosPreco(estado)[tipo]}</span>;
}
