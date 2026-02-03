export default function Header() {
  return (
    <header className="w-full h-20 flex items-center justify-between px-12">
      <h1 className="text-black font-outfit text-2xl font-extrabold">
        AI News
      </h1>

      <nav className="h-full flex items-center gap-8">
        <a href="#" className="text-zinc-500 font-inter text-sm font-medium">
          Design
        </a>
        <a href="#" className="text-zinc-500 font-inter text-sm font-medium">
          Tools
        </a>
        <a href="#" className="text-zinc-500 font-inter text-sm font-medium">
          Inspiration
        </a>
        <a href="#" className="text-zinc-500 font-inter text-sm font-medium">
          Trends
        </a>
      </nav>

      <div className="w-[280px] h-12 bg-zinc-100 rounded-full flex items-center gap-3 px-4">
        <svg className="w-[18px] h-[18px] text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search articles..."
          className="bg-transparent text-zinc-400 placeholder:text-zinc-400 font-inter text-sm font-medium outline-none flex-1"
        />
      </div>
    </header>
  );
}
