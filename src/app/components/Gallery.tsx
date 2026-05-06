export default function Gallery() {
  const items = Array.from({ length: 12 });
  return (
    <section className="px-6 py-10 bg-[#111]">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10"
            >
              <div className="h-full w-full flex items-center justify-center text-white/60 text-sm">
                Poster {i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}