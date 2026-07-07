export default function Hero() {
  return (
    <section id="inicio" className="section-dark min-h-screen flex flex-col justify-end lg:justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full opacity-30 lg:hidden"
        style={{
          backgroundImage: "url('/Frame 89.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "82% center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        className="absolute inset-0 w-full h-full hidden lg:block"
        style={{
          backgroundImage: "url('/Frame 89.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/15 lg:hidden" />

      <div className="flex flex-col items-start text-left gap-5 max-w-xl px-6 pt-10 pb-20 w-full lg:items-start lg:gap-6 lg:px-8 lg:py-24 lg:ml-[6%] lg:max-w-2xl relative z-10">
        <h1 className="font-serif font-bold text-accent text-2xl leading-[1.2] tracking-tight lg:text-[2.7rem] lg:leading-[1.15]">
          <span className="text-secondary">Calma!</span> Eu não quero que você fique de fora<br className="lg:hidden" />{" "}
          do <span className="text-secondary">CORC</span> por causa de tempo ou investimento.
        </h1>

        <p className="font-serif font-light text-secondary/90 text-sm leading-relaxed lg:text-xl">
          Eu acredito tanto que o <strong className="font-bold text-secondary">CORC</strong> é o
          que vai elevar o seu nível que decidi abrir uma{" "}
          <strong className="font-bold text-accent">exceção que não existe em nenhum outro lugar</strong>.
        </p>

        <div className="flex flex-col gap-4 font-serif font-light text-secondary/75 text-xs leading-relaxed border-l border-accent/25 pl-4 lg:border-0 lg:pl-0 lg:text-base">
          <p>
            Talvez um ano de compromisso agora pareça um passo muito grande, ou talvez o
            investimento de <strong className="font-bold text-secondary">R$500</strong> não caiba
            no seu orçamento hoje.
          </p>

          <p>
            Mas eu não gostaria que você saia daqui apenas com o{" "}
            <strong className="font-bold text-secondary">CGS</strong>, sem ter a experiência
            completa de como nós pensamos a medicina na prática, caso a caso, no{" "}
            <strong className="font-bold text-secondary">CORC</strong>.
          </p>
        </div>

        <a
          id="matricule-se"
          href="#preco"
          className="w-full text-center bg-accent text-primary font-bold text-[9px] tracking-[0.12em] uppercase px-4 py-2.5 shadow-lg shadow-accent/20 hover:bg-accent/60 transition-colors mt-2 lg:w-auto lg:self-start lg:text-sm lg:tracking-[0.15em] lg:px-8 lg:py-3.5 lg:shadow-none"
        >
          QUERO GARANTIR MEU ACESSO
        </a>
      </div>
    </section>
  );
}
