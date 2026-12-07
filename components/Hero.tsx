import Image from "next/image";

const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E";

export default function Hero() {
  return (
    <section id="inicio" className="section-dark relative isolate overflow-x-clip">
      {/* Fundo liso com grão */}
      <div
        aria-hidden
        style={{ backgroundImage: `url("${GRAIN}")`, opacity: 0.05 }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-12 text-center lg:pt-20">
        {/* H1 */}
        <h1 className="font-serif font-black leading-[1.12] tracking-tight text-balance text-secondary text-[1.85rem] sm:text-4xl lg:text-[3.4rem]">
          <span className="mb-1 block bg-gradient-to-b from-[#ffd36b] via-accent to-[#b97a06] bg-clip-text pr-2 text-[1.7em] italic leading-[1.05] text-transparent lg:mb-2">
            Calma!
          </span>
          Eu não quero que você fique de fora do CORC por causa de tempo ou investimento.
        </h1>

        {/* H2 */}
        <h2 className="mt-6 max-w-xl font-serif text-base font-light leading-relaxed text-pretty text-secondary/80 lg:mt-8 lg:max-w-2xl lg:text-xl">
          Eu acredito tanto que o <strong className="font-bold text-secondary">CORC</strong> é o que vai elevar o seu
          nível que decidi abrir uma{" "}
          <strong className="font-black text-accent">exceção que não existe em nenhum outro lugar</strong>.
        </h2>
      </div>

      {/* Texto corrido, no mesmo padrão do H2 */}
      <div className="mx-auto mt-6 flex max-w-xl flex-col gap-6 px-6 text-center font-serif text-base font-light leading-relaxed text-pretty text-secondary/80 lg:mt-8 lg:max-w-2xl lg:text-xl">
        <p>
          Talvez um ano de compromisso agora pareça um passo muito grande, ou talvez o investimento adicional de R$ 300 para
          fazer o upgrade anual não caiba no seu orçamento hoje.
        </p>
        <p>
          Mas eu não gostaria que você saia daqui apenas com o CGS, sem ter a experiência completa de como nós
          pensamos a medicina na prática, caso a caso, no CORC.
        </p>
      </div>

      {/* Imagem da plataforma: o notebook apoia na linha onde o fundo escuro vira creme */}
      <div className="relative mt-12 bg-[linear-gradient(to_bottom,transparent_calc(100%-3.2rem),#fffff2_calc(100%-3.2rem))] lg:mt-20 lg:bg-[linear-gradient(to_bottom,transparent_calc(100%-5.5rem),#fffff2_calc(100%-5.5rem))]">
        <div className="relative mx-auto max-w-5xl px-4">
          <div
            aria-hidden
            className="absolute inset-x-[10%] top-[8%] bottom-[30%] rounded-full bg-accent/25 blur-[90px]"
          />
          <Image
            src="/corc/area-de-membros.webp"
            alt="Plataforma do CORC em computador, tablet e celular"
            width={1600}
            height={1075}
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="relative w-full h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </section>
  );
}
