import Header from "./components/Header";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Carousel from "./components/Carousel";
import PromoSection from "./components/PromoSection";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Header />
      <Hero />
      <Gallery />
      <Carousel />
      <PromoSection />
      {/* Seções abaixo mantidas */}

      {/* Removido: benefícios/pacote antigo para evitar duplicidade */}

      {/* FAQ */}
      <section id="faq" className="px-6 py-16 bg-background text-foreground">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-semibold">Perguntas Frequentes</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              {
                q: "O que é a plataforma?",
                a: "Plataforma digital com arquivos PSD premium e milhares de recursos exclusivos.",
              },
              {
                q: "Para quem é indicado?",
                a: "Amantes do Photoshop, iniciantes ou avançados, que buscam otimizar e aprender técnicas novas.",
              },
              {
                q: "Quando terei acesso?",
                a: "Logo após a confirmação de pagamento, acesso imediato com suas credenciais.",
              },
              {
                q: "Quais programas posso usar?",
                a: "Adobe Photoshop, Gimp, Photopea ou qualquer editor compatível com PSD.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-xl border border-black/10 dark:border-white/10 p-6">
                <h3 className="text-lg font-medium">{item.q}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="px-6 py-16 bg-zinc-100 dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-semibold">Sobre nós</h2>
          <p className="mt-4 max-w-3xl text-zinc-700 dark:text-zinc-300">
            Comunidade dedicada aos apaixonados por design. Faça parte e vamos criar juntos!
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="#"
              className="inline-flex h-10 items-center rounded-full border border-black/10 dark:border-white/10 px-4 text-sm hover:bg-black/5 dark:hover:bg-white/10"
            >
              Nossas redes sociais
            </a>
            <a
              href="#"
              className="inline-flex h-10 items-center rounded-full border border-black/10 dark:border-white/10 px-4 text-sm hover:bg-black/5 dark:hover:bg-white/10"
            >
              Sobre nós
            </a>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="px-6 py-10 bg-black text-white">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <p className="text-sm text-white/70">© {new Date().getFullYear()} Design Flix</p>
          <a
            href="https://designflix.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white hover:underline"
          >
            Site oficial
          </a>
        </div>
      </footer>
    </main>
  );
}
