export default function PromoSection() {
  const perks = [
    "Plataforma exclusiva",
    "Acesso por 6 meses",
    "PSDs 100% Editáveis",
    "Elementos 3D e PNG",
  ];

  const benefits = [
    {
      title: "Biblioteca completa",
      desc: "Acesso completo a todos os PSDs e atualizações mensais.",
    },
    {
      title: "Acesso instantâneo",
      desc: "Após assinar você terá acesso aos arquivos imediatamente.",
    },
    {
      title: "Suporte Premium",
      desc: "Assistência sempre pronta para auxiliar você.",
    },
  ];

  return (
    <section className="px-6 py-16 bg-[#121212] text-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Garanta já todos estes benefícios e muito mais
          </h2>
          <p className="mt-2 text-white/80">
            Adquira nosso combo por um valor promocional de lançamento
          </p>
        </div>

        <div className="mt-8 mx-auto max-w-2xl rounded-2xl bg-[#0e0e0e] border border-white/10 p-8">
          <h3 className="text-xl font-semibold text-orange-500">Plano Semestral</h3>
          <ul className="mt-6 space-y-3 text-white/90">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-white text-xs">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <p className="text-white/70">6x de</p>
            <p className="text-5xl font-black">R$5,82</p>
            <p className="text-sm text-white/60 mt-1">ou R$ 34,90 à vista</p>
          </div>
          <a
            href="#"
            className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-md bg-orange-600 px-6 text-white font-semibold shadow hover:bg-orange-500"
          >
            Comprar agora
          </a>
          <p className="mt-2 text-[12px] text-white/50">* Preço de lançamento por tempo limitado.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-red-600 flex items-center justify-center text-white text-lg">
                ★
              </div>
              <h4 className="mt-3 font-medium">{b.title}</h4>
              <p className="mt-1 text-sm text-white/70 max-w-sm mx-auto">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}