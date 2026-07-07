import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";

export default function Summary() {
  return (
    <section id="preco" className="section-dark py-14 lg:py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="font-serif font-light text-accent text-[10px] sm:text-xs tracking-[0.25em] uppercase text-center mb-6 lg:text-sm">
          Oferta exclusiva de aluno CGS
        </p>

        <BorderRotate
          className="overflow-hidden"
          backgroundColor="#1a1a1a"
          borderWidth={1}
          borderRadius={0}
          animationSpeed={6}
        >
          <div className="px-5 py-10 sm:p-12 lg:p-16 text-center">
            <p className="font-serif font-light text-secondary/70 text-sm lg:text-lg leading-relaxed max-w-2xl mx-auto">
              Por isso, eu &ldquo;quebrei as regras&rdquo; e criei uma condição única para você:
            </p>

            <p className="font-serif font-bold text-secondary text-base lg:text-xl leading-relaxed max-w-2xl mx-auto mt-6">
              O <span className="text-accent">Acesso Semestral</span> ao CORC.
            </p>

            <p className="font-serif font-light text-secondary/70 text-sm lg:text-lg leading-relaxed max-w-2xl mx-auto mt-6">
              Você terá 6 meses de acesso completo a tudo o que o CORC oferece: as discussões
              de casos reais, a comunidade e a base do raciocínio clínico. Tempo suficiente
              para você sentir a transformação na sua prática e nunca mais olhar para um
              paciente da mesma forma.
            </p>

            <Separator />

            <p className="font-serif font-light text-secondary/50 text-xs tracking-[0.15em] uppercase mb-2 lg:text-sm">
              E o investimento?
            </p>

            <p className="font-serif font-light text-secondary/70 text-xs lg:text-base leading-relaxed max-w-2xl mx-auto mb-6">
              Em vez dos R$ 500 do plano anual, você vai garantir seus 6 meses por apenas:
            </p>

            <div className="flex flex-col items-center gap-2 mb-1 lg:flex-row lg:items-baseline lg:justify-center lg:gap-2">
              <p className="font-serif font-light text-secondary/40 text-xs lg:hidden">
                De <span className="line-through">R$ 500</span> por apenas
              </p>
              <span className="hidden lg:inline line-through text-secondary/30 font-serif font-light text-lg mr-2">
                R$ 500
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-secondary text-xl lg:text-2xl">R$</span>
                <span className="font-serif font-black text-secondary text-6xl leading-none tracking-tighter lg:text-8xl">
                  250
                </span>
              </div>
            </div>

            <p className="font-serif font-light text-secondary/50 text-xs mb-10 lg:text-sm">
              ou 12x de <strong className="font-bold text-secondary/80">R$ XX,XX</strong>
            </p>

            <p className="font-serif font-light text-secondary/60 text-xs lg:text-base leading-relaxed max-w-2xl mx-auto mb-8">
              <strong className="font-bold text-secondary">Atenção:</strong> Essa oferta de 6
              meses não é vendida publicamente. Você não vai encontrá-la no nosso site ou no
              Instagram. Ela é exclusiva para você que já deu o primeiro passo no CGS e está
              nesta página agora.
            </p>

            <Button size="lg" className="w-full sm:w-auto group text-[10px] px-8 py-3.5 lg:text-xs lg:px-12 lg:py-5" asChild>
              <a href="https://pay.hub.la/Bx8I7wO9zk0DmaF1OUEP" target="_blank">
                QUERO O UPGRADE
                <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-8 pt-8 border-t border-secondary/10">
              <div className="flex items-center gap-2 text-secondary/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span className="font-serif font-light text-xs">Compra 100% segura</span>
              </div>
              <div className="flex items-center gap-2 text-secondary/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                <span className="font-serif font-light text-xs">15 dias de garantia</span>
              </div>
              <div className="flex items-center gap-2 text-secondary/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="1" y="4" width="22" height="16" rx="2" />
                  <path d="M1 10h22" />
                </svg>
                <span className="font-serif font-light text-xs">Parcelamento sem juros</span>
              </div>
            </div>
          </div>
        </BorderRotate>

        <div id="offer-end-sentinel" />

        <p className="text-center mt-6">
          <a
            href="#"
            className="font-serif font-light text-secondary/35 text-xs underline hover:text-secondary/60 transition-colors lg:text-sm"
          >
            Prefiro perder essa oportunidade
          </a>
        </p>
      </div>
    </section>
  );
}

function Separator() {
  return <div className="w-10 h-px bg-accent/50 mx-auto my-8" />;
}
