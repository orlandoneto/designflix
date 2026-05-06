export default function Hero() {
  return (
    <section className="relative px-6 py-24 bg-[#0f0f0f] text-white">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
          Tenha acesso a diversos PSDs e recursos gráficos por um preço acessível
        </h1>
        <p className="mt-4 text-xl text-white/80">Acesso instantâneo e conteúdos exclusivos.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-md bg-orange-600 px-6 text-white font-semibold shadow hover:bg-orange-500"
          >
            Quer ser contribuidor
          </a>
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-md bg-orange-600 px-6 text-white font-semibold shadow hover:bg-orange-500"
          >
            Quero comprar
          </a>
        </div>
      </div>
    </section>
  );
}