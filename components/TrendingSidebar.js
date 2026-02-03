import Link from 'next/link';

export default function TrendingSidebar({ articles = [] }) {
  return (
    <aside className="w-[360px] flex flex-col gap-8">
      <div className="w-full flex flex-col gap-4 pb-6">
        <h3 className="text-black font-outfit text-xl font-extrabold">
          Trending Now
        </h3>

        <div className="flex flex-col gap-0">
          {articles.slice(0, 5).map((article, index) => (
            <Link
              key={article.link}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex gap-3 py-3 hover:bg-zinc-50 px-2 rounded-lg -mx-2 transition-colors"
            >
              <span
                className={`font-outfit text-2xl flex-shrink-0 ${
                  index === 0 ? 'font-black' : 'font-light text-zinc-500'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex-1 flex flex-col gap-1 min-w-0">
                <span className="text-black font-outfit text-sm font-semibold line-clamp-2">
                  {article.title}
                </span>
                <span className="text-zinc-400 font-inter text-xs font-medium">
                  {article.views || Math.floor(Math.random() * 3000) + 500} reads
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="w-full bg-black rounded-2xl p-6 flex flex-col gap-4">
        <h3 className="text-white font-outfit text-xl font-extrabold">
          Weekly Digest
        </h3>
        <p className="text-zinc-400 font-inter text-sm font-medium leading-[1.4]">
          Get the best AI news delivered to your inbox every week.
        </p>
        <div className="w-full h-11 flex gap-2">
          <div className="flex-1 bg-zinc-800 rounded-xl flex items-center px-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-zinc-500 placeholder:text-zinc-500 font-inter text-sm font-medium outline-none w-full"
            />
          </div>
          <button className="h-full bg-white rounded-xl px-4 flex items-center justify-center hover:bg-zinc-100 transition-colors">
            <span className="text-black font-outfit text-sm font-semibold">
              Subscribe
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
