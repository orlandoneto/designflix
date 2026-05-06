export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full bg-black/95 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <div className="text-2xl font-black tracking-wide">
          <span className="text-red-600">DESIGN</span> <span className="text-red-600">FLIX</span>
        </div>
        <nav className="flex items-center gap-6">
          <a href="#" className="text-sm text-white/80 hover:text-white">Login</a>
        </nav>
      </div>
    </header>
  );
}