import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import Reveal from "@/components/Reveal";
import { OFFER } from "@/lib/offer";

export default function Summary() {
  return (
    <section id="preco" className="section-dark py-14 lg:py-28 px-5 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <Reveal>
          <BorderRotate
            className="overflow-hidden"
            backgroundColor="#1a1a1a"
            borderWidth={1}
            borderRadius={28}
            animationSpeed={6}
          >
            <div className="p-6 sm:p-10 lg:p-14 text-center">
              <p className="font-serif font-bold text-secondary text-lg lg:text-2xl leading-snug">E o investimento?</p>

              <p className="mt-4 font-serif font-light text-secondary/80 text-base lg:text-xl leading-relaxed text-pretty">
                O upgrade anual custa mais {OFFER.upgradePrice} após a compra do CGS. Nesta oferta, você garante 6 meses de
                acesso ao CORC por apenas:
              </p>

              <div className="mt-5 flex items-baseline justify-center gap-1.5">
                <span className="font-serif font-bold text-secondary text-xl lg:text-2xl">R$</span>
                <span className="font-serif font-black text-accent text-6xl lg:text-[5.5rem] leading-none tracking-tighter">
                  {OFFER.price}
                </span>
                <span className="font-serif font-bold text-secondary/70 text-lg lg:text-2xl">,00</span>
              </div>

              <div className="w-10 h-px bg-accent/50 mx-auto my-7 lg:my-9" />

              <p className="font-serif font-light text-secondary/80 text-sm lg:text-base leading-relaxed text-pretty">
                <strong className="font-bold text-secondary">Atenção:</strong> Essa oferta de 6 meses NÃO é vendida
                publicamente. Você não vai encontrá-la no nosso site ou no Instagram. Ela é exclusiva para você que já
                deu o primeiro passo no CGS e está nesta página agora.
              </p>

              <div className="mt-8 flex flex-col gap-4 lg:mt-10">
                <Button size="lg" className="w-full group px-6 py-4 text-[10px] text-center leading-snug tracking-[0.1em] lg:py-5 lg:text-xs rounded-xl" asChild>
                  <a href={OFFER.checkoutUrl} target="_blank" rel="noopener">
                    Quero 6 meses de CORC
                    <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <a
                  href={OFFER.declineUrl}
                  className="text-center font-serif font-normal text-secondary/75 text-[0.8rem] lg:text-base underline underline-offset-4 decoration-secondary/40 hover:text-secondary transition-colors"
                >
                  Continuar apenas com o CGS
                </a>
              </div>
            </div>
          </BorderRotate>
        </Reveal>

        <div id="offer-end-sentinel" />
      </div>
    </section>
  );
}
